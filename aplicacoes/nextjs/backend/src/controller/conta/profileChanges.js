const bcrypt=require('bcryptjs'),crypto=require('node:crypto');
const {User,Session}=require('../../model/usuarios');
const {Operation,Subscription}=require('../../model/comercial');
const {need,text}=require('../../utils/http');
const {call}=require('../../utils/mockIntegration');
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
async function reauth(req){need(typeof req.body?.password==='string','Reautenticação necessária',403);const u=await User.findById(req.user.id).select('+passwordHash +emailChange +phoneChange');need(u&&u.passwordHash&&await bcrypt.compare(req.body.password,u.passwordHash),'Reautenticação necessária',403);return u;}
const attempts=(state,now)=>(state?.attempts||[]).filter(t=>t>now-3600000);
exports.requestEmail=async(req,res)=>{
 const u=await reauth(req),target=String(req.body?.email||'').trim().toLowerCase(),now=Date.now();
 need(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target)&&target.length<=254&&target!==u.email,'E-mail inválido');
 need(!await User.exists({email:target,_id:{$ne:u.id}}),'E-mail indisponível',409);
 const hits=attempts(u.emailChange,now);need(hits.length<5&&!hits.some(t=>t>now-60000),'Aguarde para reenviar',429);
 const raw=crypto.randomBytes(32).toString('hex');
 const change={target,hash:digest(raw),expires:now+86400000,attempts:[...hits,now]};
 const guard=u.emailChange?.hash?{'emailChange.hash':u.emailChange.hash}:{emailChange:{$exists:false}};
 const updated=await User.updateOne({_id:u.id,...guard},{$set:{emailChange:change}});
 need(updated.modifiedCount===1,'Solicitação alterada; tente novamente',409);
 const link=new URL('/conta/perfil',process.env.FRONTEND_ORIGIN||'http://localhost:3000');link.searchParams.set('emailToken',raw);
 await call('mail',{email:target,purpose:'email-change',link:link.href});
 await call('mail',{email:u.email,purpose:'email-change-notice',link:new URL('/conta/perfil',process.env.FRONTEND_ORIGIN||'http://localhost:3000').href});
 res.json({pending:true,expiresAt:new Date(change.expires)});
};
exports.confirmEmail=async(req,res)=>{
 const token=req.body?.token;need(typeof token==='string'&&/^[a-f0-9]{64}$/.test(token),'Link inválido');
 const u=await User.findOne({_id:req.user.id,'emailChange.hash':digest(token),'emailChange.expires':{$gt:Date.now()}}).select('+emailChange');
 need(u&&u.emailChange,'Link inválido, expirado ou utilizado',409);
 const changed=await User.findOneAndUpdate({_id:u.id,email:u.email,'emailChange.hash':digest(token),'emailChange.expires':{$gt:Date.now()}},{$set:{email:u.emailChange.target},$unset:{emailChange:1}},{new:true,runValidators:true});
 need(changed,'E-mail indisponível ou link utilizado',409);
 await Session.deleteMany({user:u.id,_id:{$ne:req.session.id}});
 res.json({email:changed.email});
};
exports.requestPhone=async(req,res)=>{
 const u=await reauth(req),target=String(req.body?.phone||'').replace(/[^+0-9]/g,''),now=Date.now();
 need(/^\+[1-9]\d{7,14}$/.test(target)&&target!==u.phone,'Telefone inválido');
 const hits=attempts(u.phoneChange,now);need(hits.length<5&&!hits.some(t=>t>now-60000),'Aguarde para reenviar',429);
 const code=String(crypto.randomInt(100000,1000000));
 const change={target,hash:digest(code),expires:now+600000,attempts:[...hits,now]};
 const guard=u.phoneChange?.hash?{'phoneChange.hash':u.phoneChange.hash}:{phoneChange:{$exists:false}};
 const updated=await User.updateOne({_id:u.id,...guard},{$set:{phoneChange:change}});
 need(updated.modifiedCount===1,'Solicitação alterada; tente novamente',409);
 await call('sms',{phone:target,code});res.json({pending:true,expiresAt:new Date(change.expires)});
};
exports.confirmPhone=async(req,res)=>{
 const code=req.body?.code;need(typeof code==='string'&&/^\d{6}$/.test(code),'Código inválido');
 const u=await User.findOne({_id:req.user.id,'phoneChange.hash':digest(code),'phoneChange.expires':{$gt:Date.now()}}).select('+phoneChange');
 need(u&&u.phoneChange,'Código inválido ou expirado',409);
 const changed=await User.findOneAndUpdate({_id:u.id,'phoneChange.hash':digest(code),'phoneChange.expires':{$gt:Date.now()}},{$set:{phone:u.phoneChange.target},$unset:{phoneChange:1}},{new:true});
 need(changed,'Código utilizado',409);res.json({phone:changed.phone});
};
exports.requestDeletion=async(req,res)=>{
 const u=await reauth(req);
 need(req.body?.confirm===true,'Confirmação necessária');
 need(!await Operation.exists({user:u.id,type:'account-deletion',status:'pendente'}),'Pedido já existente',409);
 const op=await Operation.create({user:u.id,type:'account-deletion',data:{requestedAt:new Date(),eligibleAt:new Date(Date.now()+7*86400000)},status:'pendente'});
 await User.updateOne({_id:u.id},{$set:{deletionRequestedAt:new Date(), 'availability.online':false}});
 await Subscription.updateMany({user:u.id,status:'ativo'},{$set:{renew:false}});
 await Operation.updateMany({user:u.id,type:'checkout',status:'pendente'},{$set:{status:'cancelado'}});
 await call('mail',{email:u.email,purpose:'account-deletion',link:new URL('/conta/perfil',process.env.FRONTEND_ORIGIN||'http://localhost:3000').href});
 res.status(201).json({id:op.id,eligibleAt:op.data.eligibleAt,status:op.status});
};
exports.deletionStatus=async(req,res)=>{
 const op=await Operation.findOne({user:req.user.id,type:'account-deletion',status:'pendente'}).sort({createdAt:-1});
 const office=op?await require('../../model/comercial').Office.findOne({members:{$elemMatch:{user:req.user.id,role:'Proprietário'}},closedAt:null}):null;
 res.json(op?{id:op.id,eligibleAt:op.data.eligibleAt,status:op.status,officeResolutionRequired:!!office}:null);
};
exports.cancelDeletion=async(req,res)=>{
 const op=await Operation.findOneAndUpdate({user:req.user.id,type:'account-deletion',status:'pendente','data.eligibleAt':{$gt:new Date()}},{$set:{status:'cancelado'}},{new:true});
 need(op,'Pedido inexistente ou prazo encerrado',404);await User.updateOne({_id:req.user.id},{$unset:{deletionRequestedAt:1}});res.json({status:op.status});
};

exports.updateBirthday=async(req,res)=>{
 const u=await reauth(req),value=req.body?.birthday;
 need(require('../../utils/registration').adult(value),'Data de nascimento inválida');
 const updated=await User.findByIdAndUpdate(u.id,{$set:{'details.birthday':value}},{new:true}).select('+details');
 res.json({birthday:updated.details.birthday});
};
