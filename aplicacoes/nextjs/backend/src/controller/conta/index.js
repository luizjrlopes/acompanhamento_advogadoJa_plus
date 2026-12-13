const {User}=require('../../model/usuarios');const {Notification}=require('../../model/comercial');const {need,text,validChannels,unavailable}=require('../../utils/http');
const profile=u=>({name:u.name,email:u.email,phone:u.phone});
exports.profile=(req,res)=>res.json(profile(req.user));
exports.saveProfile=unavailable; // Q044: reautenticação e validação de divergência ainda não integradas.
exports.preferences=(req,res)=>res.json(req.user.preferences);
exports.savePreferences=async(req,res)=>{const b=req.body||{};const patch={};for(const [k,v] of Object.entries(b)){need(['channels','time','notifications','location','marketing'].includes(k),'Preferência inválida');need(k==='channels'?Array.isArray(v)&&(v.length===0||validChannels(v)):k==='time'?typeof v==='string'&&v.length<=100:typeof v==='boolean','Valor inválido');patch['preferences.'+k]=v;}const u=Object.keys(patch).length?await User.findByIdAndUpdate(req.user.id,{$set:patch},{new:true,runValidators:true}):req.user;res.json(u.preferences);};
exports.agenda=(req,res)=>res.json(req.user.agenda);
exports.saveAgenda=async(req,res)=>{const days=req.body?.days;const hh=/^([01]\d|2[0-3]):[0-5]\d$/;need(Array.isArray(days)&&days.length===7&&days.every(d=>d&&typeof d.active==='boolean'&&hh.test(d.start)&&hh.test(d.end)&&(!d.active||d.start<d.end)),'Agenda inválida');const u=await User.findByIdAndUpdate(req.user.id,{$set:{agenda:days.map(({active,start,end})=>({active,start,end}))}},{new:true,runValidators:true});res.json(u.agenda);};
exports.notifications=async(req,res)=>{const rows=await Notification.find({user:req.user.id}).sort({createdAt:-1}).limit(100);res.json(rows.map(n=>({id:n.id,title:n.title,message:n.message,destination:n.destination,read:n.read,createdAt:n.createdAt})));};
exports.markRead=async(req,res)=>{const ids=req.body?.ids;need(Array.isArray(ids)&&ids.length<=100&&ids.every(x=>typeof x==='string'&&/^[a-f0-9]{24}$/i.test(x)),'IDs inválidos');await Notification.updateMany({user:req.user.id,_id:{$in:ids},read:false},{$set:{read:true}});res.json({});};
exports.support=unavailable;
