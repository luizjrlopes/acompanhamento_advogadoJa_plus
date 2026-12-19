const crypto=require('node:crypto');
const {User,Session}=require('../../model/usuarios');
const {Office,Request,Subscription,Operation,Notification}=require('../../model/comercial');
const {call}=require('../../utils/mockIntegration');
const notificationId=(op,request,recipient)=>crypto.createHash('sha256').update(op+':'+request+':'+recipient).digest('hex').slice(0,24);
async function notify(op,request,recipient,status){
 if(!recipient)return;
 await Notification.findOneAndUpdate({_id:notificationId(op.id,request.id,String(recipient))},{$setOnInsert:{user:recipient,title:'Atendimento atualizado',message:status==='pendente'?'Uma solicitação foi cancelada após exclusão da conta.':'Um atendimento foi encerrado após exclusão da conta.',destination:String(request.client)===String(recipient)?'/cliente/solicitacoes':'/advogado/atendimentos'}},{upsert:true});
}
async function finalize(op){
 const u=await User.findById(op.user);
 if(!u){await Operation.updateOne({_id:op.id},{$set:{status:'concluido'}});return;}
 if(u.accountDeletedAt){await Operation.updateOne({_id:op.id},{$set:{status:'concluido'}});return;}
 if(await Office.exists({members:{$elemMatch:{user:u.id,role:'Proprietário'}},closedAt:null}))return;
 const claimed=await Operation.findOneAndUpdate({_id:op.id,status:op.status,updatedAt:op.updatedAt,'data.eligibleAt':{$lte:new Date()}},{$set:{status:'processando'}},{new:true});
 if(!claimed)return;
 try{
  const office=await Office.findOne({'members.user':u.id,closedAt:null});
  if(office)await Office.updateOne({_id:office.id},{$pull:{members:{user:u.id}}});
  await Office.updateMany({'formerMembers.user':u.id},{$set:{'formerMembers.$[member].name':'Conta excluída'}},{arrayFilters:[{'member.user':u.id}]});
  for await(const r of Request.find({$or:[{client:u.id},{lawyer:u.id},{assignee:u.id}],status:{$in:['pendente','aceita']}}).cursor()){
   const previous=r.status,next=previous==='pendente'?'cancelada':'encerrada';
   const changed=await Request.updateOne({_id:r.id,status:previous},{$set:{status:next,active:false}});
   if(changed.modifiedCount!==1)continue;
   const counterpart=String(r.client)===u.id?(r.assignee||r.lawyer):r.client;
   await notify(op,r,counterpart,previous);
  }
  await Request.updateMany({client:u.id},{$set:{description:''}});
  await Request.updateMany({client:u.id,'rating.comment':{$exists:true}},{$set:{'rating.comment':''}});
  await Subscription.updateMany({user:u.id},{$set:{status:'cancelado',renew:false,until:new Date()}});
  await Operation.deleteMany({user:u.id,type:{$nin:['checkout','account-deletion','office-action','invite']}});
  await Notification.deleteMany({user:u.id});
  await call('mail',{email:u.email,purpose:'account-deletion-complete',link:new URL('/entrar',process.env.FRONTEND_ORIGIN||'http://localhost:3000').href});
  const now=new Date();
  await User.updateOne({_id:u.id,accountDeletedAt:{$exists:false}},{$set:{name:'Conta excluída',email:'deleted-'+u.id+'@deleted.invalid',cpf:'deleted:'+u.id,phone:'',roles:[],externalIds:[],registrationComplete:false,confirmed:false,details:{},photo:null,consents:{},preferences:{channels:[],time:'',notifications:false,location:false,marketing:false},availability:{online:false,priority:false,consultation:false,modality:'Online',radiusKm:null,city:'',uf:''},agenda:[],oab:null,oabUf:null,oabValidated:false,oabVerifiedName:null,academicValidated:false,academic:null,areas:[],location:null,aiHistoryEnabled:false,accountDeletedAt:now},$unset:{passwordHash:1,confirmation:1,recovery:1,socialVerifiedEmail:1,socialLinkChallenge:1,emailChange:1,phoneChange:1,deletionRequestedAt:1}});
  await Session.deleteMany({user:u.id});
  await Operation.updateOne({_id:op.id},{$set:{status:'concluido','data.completedAt':now}});
 }catch(e){
  await Operation.updateOne({_id:op.id,status:'processando'},{$set:{status:'pendente','data.lastErrorAt':new Date()}});
  throw e;
 }
}
async function reconcileDue(){
 const now=new Date();
 const rows=await Operation.find({type:'account-deletion','data.eligibleAt':{$lte:now},$or:[{status:'pendente'},{status:'processando',updatedAt:{$lt:new Date(now-300000)}}]}).sort({'data.eligibleAt':1}).limit(100);
 for(const op of rows)try{await finalize(op);}catch{console.warn('Exclusão de conta pendente de reconciliação',op.id);}
}
function start(){
 void reconcileDue().catch(()=>console.warn('Reconciliação de exclusão indisponível'));
 setInterval(()=>void reconcileDue().catch(()=>console.warn('Reconciliação de exclusão indisponível')),3600000).unref();
}
module.exports={reconcileDue,start};
