const crypto=require('node:crypto');
const {Subscription,Operation}=require('../../model/comercial');
const {call}=require('../../utils/mockIntegration');
async function reconcileDue(){
 if(process.env.NODE_ENV==='production'||process.env.MOCK_PAYMENT_ENABLED!=='true')return;
 const due=await Subscription.find({status:'ativo',until:{$lte:new Date()},renew:true,method:'cartao'}).sort({until:1}).limit(100);
 for(const sub of due){
  if(!await Subscription.exists({_id:sub.id,renew:true,status:'ativo',until:sub.until}))continue;
  const id=crypto.createHash('sha256').update('renew:'+sub.id+':'+sub.until.toISOString()).digest('hex').slice(0,24);
  let op=await Operation.findById(id);
  if(op?.status==='aceito'){await Subscription.updateOne({_id:sub.id,status:'ativo'},{$set:{status:'vencido'}});continue;}
  if(['recusado','expirado'].includes(op?.status))continue;
  if(!op)try{op=await Operation.findOneAndUpdate({_id:id,user:sub.user,type:'checkout'},{$setOnInsert:{status:'pendente',data:{plan:sub.plan,method:'cartao',amountCents:sub.amountCents,currency:'BRL',simulated:true,renew:true,previousSubscriptionId:sub.id}}},{upsert:true,new:true,setDefaultsOnInsert:true});}catch(e){if(e.code!==11000)throw e;op=await Operation.findById(id);}
  if(!op||op.status!=='pendente')continue;
  try{await call('payments/confirm',{operationId:op.id,amountCents:op.data.amountCents});}catch(e){console.warn('Renovação simulada pendente de reconciliação',op.id);}
  const latest=await Operation.findById(id);
  if(latest?.status==='aceito')await Subscription.updateOne({_id:sub.id,status:'ativo'},{$set:{status:'vencido'}});
 }
}
function start(){
 if(process.env.NODE_ENV==='production'||process.env.MOCK_PAYMENT_ENABLED!=='true')return;
 void reconcileDue().catch(()=>console.warn('Reconciliação simulada indisponível'));
 setInterval(()=>void reconcileDue().catch(()=>console.warn('Reconciliação simulada indisponível')),3600000).unref();
}
module.exports={reconcileDue,start};
