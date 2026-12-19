const legal=require('../../utils/legal');const {User}=require('../../model/usuarios');const {Operation}=require('../../model/comercial');
const {need}=require('../../utils/http');
function profile(req){const role=req.body?.profile||req.query?.profile||req.user.roles[0];need(['Cliente','Advogado'].includes(role)&&req.user.roles.includes(role),'Perfil inválido',403);return role;}
exports.status=async(req,res)=>{const role=profile(req),documents=await legal.documents(role);res.json({role,documents,accepted:await legal.accepted(req.user.id,role,documents)});};
exports.accept=async(req,res)=>{const role=profile(req);await legal.accept(req.user.id,role,req.body?.terms,req.body?.privacy);res.json({accepted:true});};

exports.lawyerStatus=async(req,res)=>{need(req.user.roles.includes('Advogado'),'Acesso não permitido',403);const submitted=req.user.oabValidated||!!await Operation.exists({user:req.user.id,type:'oab',status:'pendente'});res.json({submitted,validated:req.user.oabValidated,complete:!!(req.user.lawyerOnboarding?.completedAt&&await legal.accepted(req.user.id,'Advogado'))});};
exports.lawyerComplete=async(req,res)=>{need(req.user.roles.includes('Advogado'),'Acesso não permitido',403);const submitted=req.user.oabValidated||!!await Operation.exists({user:req.user.id,type:'oab',status:'pendente'});need(submitted,'Envie os dados profissionais para análise',409);need(await legal.accepted(req.user.id,'Advogado'),'Aceites legais obrigatórios',409);await User.updateOne({_id:req.user.id},{$set:{'lawyerOnboarding.completedAt':new Date()}});res.json({complete:true});};
