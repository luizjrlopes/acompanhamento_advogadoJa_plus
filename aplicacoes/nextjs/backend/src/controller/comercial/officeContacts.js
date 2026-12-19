const crypto=require('node:crypto'),bcrypt=require('bcryptjs');
const {Office,Operation,Subscription}=require('../../model/comercial');
const {User}=require('../../model/usuarios');
const {need}=require('../../utils/http');
const {call}=require('../../utils/mockIntegration');
const digest=v=>crypto.createHash('sha256').update(v).digest('hex');
async function managed(req){
 const office=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}}}).select('+pendingContact');
 need(office,'Acesso não permitido',403);
 const owner=office.members.find(m=>m.role==='Proprietário');
 need(owner&&await Subscription.exists({user:owner.user,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:new Date()}}),'Plano de sociedade ativo obrigatório',403);
 return office;
}
exports.request=async(req,res)=>{
 const b=req.body||{},field=b.field,value=typeof b.value==='string'?b.value.trim():'';
 need(['email','phone','whatsapp'].includes(field),'Contato inválido');
 const u=await User.findById(req.user.id).select('+passwordHash');
 need(typeof b.password==='string'&&u.passwordHash&&await bcrypt.compare(b.password,u.passwordHash),'Reautenticação necessária',403);
 const office=await managed(req);
 const target=field==='email'?value.toLowerCase():value.replace(/[^+0-9]/g,'');
 need(field==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target)&&target.length<=254:/^\+[1-9]\d{7,14}$/.test(target),'Contato inválido');
 need(target!==office.contact?.[field],'Contato já confirmado',409);
 const now=Date.now(),previous=office.pendingContact?.[field],attempts=(previous?.attempts||[]).filter(t=>t>now-3600000);
 need(attempts.length<5&&!attempts.some(t=>t>now-60000),'Aguarde para reenviar',429);
 const raw=field==='email'?crypto.randomBytes(32).toString('hex'):String(crypto.randomInt(100000,1000000));
 const pending={target,hash:digest(raw),expiresAt:new Date(now+(field==='email'?86400000:600000)),attempts:[...attempts,now]};
 const guard=previous?.hash?{['pendingContact.'+field+'.hash']:previous.hash}:{['pendingContact.'+field]:{$exists:false}};
 const updated=await Office.updateOne({_id:office.id,...guard},{$set:{['pendingContact.'+field]:pending}});
 need(updated.modifiedCount===1,'Contato alterado; tente novamente',409);
 if(field==='email'){const link=new URL('/escritorio',process.env.FRONTEND_ORIGIN||'http://localhost:3000');link.searchParams.set('contact','email');link.searchParams.set('token',raw);await call('mail',{email:target,purpose:'office-contact',link:link.href});}
 else await call('sms',{phone:target,code:raw,purpose:'office-contact'});
 res.json({field,pending:true,expiresAt:pending.expiresAt});
};
exports.confirm=async(req,res)=>{
 const field=req.body?.field,token=req.body?.token;
 need(['email','phone','whatsapp'].includes(field)&&typeof token==='string'&&(field==='email'?/^[a-f0-9]{64}$/.test(token):/^\d{6}$/.test(token)),'Confirmação inválida');
 const office=await managed(req),pending=office.pendingContact?.[field];
 need(pending&&pending.hash===digest(token)&&new Date(pending.expiresAt)>new Date(),'Código inválido ou expirado',409);
 const updated=await Office.findOneAndUpdate({_id:office.id,['pendingContact.'+field+'.hash']:digest(token),['pendingContact.'+field+'.expiresAt']:{$gt:new Date()}},{$set:{['contact.'+field]:pending.target},$unset:{['pendingContact.'+field]:1}},{new:true}).select('+pendingContact');
 need(updated,'Código utilizado',409);
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:office.id,action:'confirm-contact',field}});
 res.json({field,value:updated.contact[field]});
};
