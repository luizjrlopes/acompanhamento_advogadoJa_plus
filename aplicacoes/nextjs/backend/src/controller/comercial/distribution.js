const {User}=require('../../model/usuarios');
const {Office,Request,Operation,Notification}=require('../../model/comercial');
const {need}=require('../../utils/http');
async function choose(office,area,type){
 const owner=office.members.find(m=>m.role==='Proprietário');
 need(owner,'Responsável do escritório indisponível',409);
 if(office.distribution==='Manual')return {user:owner.user,queued:true,reason:'manual'};
 const users=await User.find({_id:{$in:office.members.map(m=>m.user)},roles:'Advogado',oabValidated:true});
 const eligible=users.filter(u=>office.distribution==='Especialidade'?u.areas.includes(area):office.distribution==='Disponibilidade'?u.availability.online&&(type==='Prioritário'?u.availability.priority:u.availability.consultation):true);
 if(!eligible.length)return {user:owner.user,queued:true,reason:'sem-elegivel'};
 const counts=await Request.aggregate([{$match:{assignee:{$in:eligible.map(u=>u._id)},active:true}},{$group:{_id:'$assignee',total:{$sum:1}}}]);
 const load=new Map(counts.map(x=>[String(x._id),x.total]));
 eligible.sort((a,b)=>(load.get(a.id)||0)-(load.get(b.id)||0)||new Date(office.members.find(m=>String(m.user)===a.id)?.joinedAt||office.createdAt)-new Date(office.members.find(m=>String(m.user)===b.id)?.joinedAt||office.createdAt)||a.id.localeCompare(b.id));
 return {user:eligible[0]._id,queued:false,reason:office.distribution};
}
async function officeFor(lawyerId){return Office.findOne({'members.user':lawyerId,closedAt:null});}
async function officeRequests(req,res){
 const office=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}},closedAt:null});
 need(office,'Acesso não permitido',403);
 const rows=await Request.find({office:office.id}).sort({createdAt:-1}).limit(100);
 res.json(rows.map(r=>({id:r.id,area:r.area,type:r.type,status:r.status,deadline:r.deadline,assignee:String(r.assignee||r.lawyer),queued:r.queued,createdAt:r.createdAt})));
}
async function assign(req,res){
 const office=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}},closedAt:null});
 need(office,'Acesso não permitido',403);
 const memberId=req.body?.memberId;need(typeof memberId==='string'&&/^[a-f0-9]{24}$/i.test(memberId)&&office.members.some(m=>String(m.user)===memberId),'Integrante inválido');
 const target=await User.findById(memberId);need(target?.oabValidated&&target.roles.includes('Advogado'),'OAB validada obrigatória',403);
 const r=await Request.findOne({_id:req.params.id,office:office.id,status:'pendente',deadline:{$gt:new Date()}});
 need(r,'Solicitação indisponível',404);
 const previous=String(r.assignee||r.lawyer);
 const updated=await Request.findOneAndUpdate({_id:r.id,status:'pendente',assignee:r.assignee||{$exists:false},deadline:{$gt:new Date()}},{$set:{assignee:target.id,queued:false},$push:{assignmentHistory:{user:target.id,at:new Date(),by:req.user.id,reason:'manual'}}},{new:true});
 need(updated,'Atribuição alterada',409);
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:office.id,action:'assign-request',request:r.id,from:previous,to:target.id}});
 await Notification.create({user:target.id,title:'Nova solicitação designada',message:'Uma solicitação foi atribuída a você.',destination:'/advogado/atendimentos'});
 res.json({id:updated.id,assignee:target.id,queued:false});
}
module.exports={choose,officeFor,officeRequests,assign};
