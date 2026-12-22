const {User}=require('../../model/usuarios');const {Notification,Operation}=require('../../model/comercial');const {support:sendSupport}=require('../../integrations/mail');const {need,text,validChannels}=require('../../utils/http');
const profile=u=>({name:u.name,email:u.email,phone:u.phone,birthday:u.details?.birthday||''});
exports.profile=async(req,res)=>res.json(profile(await User.findById(req.user.id).select('+details')));
exports.saveProfile=async(req,res)=>{
 const {name,password}=req.body||{};
 need(Object.keys(req.body||{}).every(k=>['name','password'].includes(k))&&text(name,200),'Dados inválidos');
 need(typeof password==='string'&&Buffer.byteLength(password)<=72,'Confirme sua senha',403);
 const u=await User.findById(req.user.id).select('+passwordHash +details');
 need(u&&u.passwordHash&&await require('bcryptjs').compare(password,u.passwordHash),'Reautenticação necessária. Contas sociais sem senha podem criá-la pela recuperação.',403);
 if(u.oabValidated&&u.oabVerifiedName?.trim().toLocaleLowerCase('pt-BR')!==name.trim().toLocaleLowerCase('pt-BR')){
  need(!await Operation.exists({user:u.id,type:'name-review',status:'pendente'}),'Revisão de nome já solicitada',409);
  await Operation.create({user:u.id,type:'name-review',status:'pendente',data:{requestedName:name.trim(),verifiedName:u.oabVerifiedName||null}});
  return res.json({...profile(u),reviewPending:true});
 }
 const updated=await User.findOneAndUpdate({_id:u.id,passwordHash:u.passwordHash},{$set:{name:name.trim()}},{new:true,runValidators:true}).select('+details');
 need(updated,'Credenciais alteradas; tente novamente',409);
 res.json(profile(updated));
};
exports.preferences=(req,res)=>res.json(req.user.preferences);
exports.savePreferences=async(req,res)=>{const b=req.body||{};const patch={};const periods=['Manhã','Tarde','Noite'];for(const [k,v] of Object.entries(b)){
  need(['channels','time','periods','whatsappNumber','contactEmail','notifications','location','marketing'].includes(k),'Preferência inválida');
  if(['periods','whatsappNumber','contactEmail'].includes(k))need(req.user.roles.includes('Cliente'),'Perfil Cliente obrigatório',403);
  if(k==='channels')need(Array.isArray(v)&&(v.length===0||validChannels(v)),'Canais inválidos');
  else if(k==='periods')need(Array.isArray(v)&&v.length<=3&&new Set(v).size===v.length&&v.every(x=>periods.includes(x)),'Períodos inválidos');
  else if(k==='time')need(typeof v==='string'&&v.length<=100,'Horário inválido');
  else if(k==='whatsappNumber')need(typeof v==='string'&&(!v.trim()||/^\+[1-9]\d{7,14}$/.test(v.trim())),'WhatsApp inválido');
  else if(k==='contactEmail')need(typeof v==='string'&&v.length<=254&&(!v.trim()||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())),'E-mail alternativo inválido');
  else need(typeof v==='boolean','Valor inválido');
  patch['preferences.'+k]=k==='contactEmail'?v.trim().toLowerCase():k==='whatsappNumber'?v.trim():v;
}const u=Object.keys(patch).length?await User.findByIdAndUpdate(req.user.id,{$set:patch},{new:true,runValidators:true}):req.user;res.json(u.preferences);};
exports.agenda=(req,res)=>res.json(req.user.agenda);
exports.saveAgenda=async(req,res)=>{const days=req.body?.days;const hh=/^([01]\d|2[0-3]):[0-5]\d$/;need(Array.isArray(days)&&days.length===7&&days.every(d=>d&&typeof d.active==='boolean'&&hh.test(d.start)&&hh.test(d.end)&&(!d.active||d.start<d.end)),'Agenda inválida');const u=await User.findByIdAndUpdate(req.user.id,{$set:{agenda:days.map(({active,start,end})=>({active,start,end}))}},{new:true,runValidators:true});res.json(u.agenda);};
exports.notifications=async(req,res)=>{const rows=await Notification.find({user:req.user.id}).sort({createdAt:-1}).limit(100);res.json(rows.map(n=>({id:n.id,title:n.title,message:n.message,destination:n.destination,read:n.read,createdAt:n.createdAt})));};
exports.markRead=async(req,res)=>{const ids=req.body?.ids;need(Array.isArray(ids)&&ids.length<=100&&ids.every(x=>typeof x==='string'&&/^[a-f0-9]{24}$/i.test(x)),'IDs inválidos');await Notification.updateMany({user:req.user.id,_id:{$in:ids},read:false},{$set:{read:true}});res.json({});};
exports.support=async(req,res)=>{const {subject,message}=req.body||{};need(text(subject,120)&&text(message,3000),'Solicitação inválida');const op=await Operation.create({user:req.user.id,type:'support',data:{subject:subject.trim(),message:message.trim()},status:'pendente'});try{await sendSupport({name:req.user.name,email:req.user.email,subject:subject.trim(),message:message.trim(),protocol:op.id});await Operation.updateOne({_id:op.id},{$set:{status:'aceito'}});res.status(201).json({protocol:op.id});}catch(e){await Operation.updateOne({_id:op.id},{$set:{status:'falha'}});throw e;}};
