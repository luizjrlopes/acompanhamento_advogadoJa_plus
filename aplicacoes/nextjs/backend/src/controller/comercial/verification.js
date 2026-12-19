const {User,Operation,need,text,oab,academic,verificationKind}=require('./extendedShared');
exports.verification=async(req,res)=>{const k=verificationKind(req);const latest=await Operation.findOne({user:req.user.id,type:k}).sort({createdAt:-1});res.json({validated:k==='oab'?req.user.oabValidated:req.user.academicValidated,pending:latest?.status==='pendente',correctionRequired:latest?.status==='reprovado',data:latest?.data||null});};
exports.submitVerification=async(req,res)=>{const k=verificationKind(req),b=req.body||{};let data;if(k==='oab'){need(text(b.number,20)&&/^[A-Z]{2}$/.test(b.uf)&&Array.isArray(b.areas)&&b.areas.length>0&&b.areas.every(a=>text(a,80)),'Dados OAB inválidos');data={number:b.number,uf:b.uf,areas:b.areas};}else{need(text(b.institution,200)&&text(b.course,200)&&text(b.period,40)&&text(b.enrollment,80),'Dados acadêmicos inválidos');data={institution:b.institution,course:b.course,period:b.period,enrollment:b.enrollment};}need(!await Operation.exists({user:req.user.id,type:k,status:'pendente'}),'Análise pendente',409);let status='pendente';if(k==='oab'){const result=await oab({number:b.number,uf:b.uf,scenario:process.env.MOCK_OAB_SCENARIO||'pending'});need(result.simulated===true&&['pending','approved','rejected'].includes(result.status),'Resposta OAB inválida',503);status=result.status==='approved'?'aprovado':result.status==='rejected'?'reprovado':'pendente';if(status==='aprovado')await User.updateOne({_id:req.user.id},{$set:{oab:b.number,oabUf:b.uf,areas:b.areas,oabValidated:true,oabVerifiedName:req.user.name}});}else{const result=await academic({institution:b.institution,enrollment:b.enrollment,scenario:process.env.MOCK_ACADEMIC_SCENARIO||'pending'});need(result.simulated===true&&['pending','approved','rejected'].includes(result.status),'Resposta acadêmica inválida',503);status=result.status==='approved'?'aprovado':result.status==='rejected'?'reprovado':'pendente';if(status==='aprovado')await User.updateOne({_id:req.user.id},{$set:{academic:data,academicValidated:true}});}if(k==='oab'&&status==='aprovado')await require('./officeInvites').autoJoin(await User.findById(req.user.id));const o=await Operation.create({user:req.user.id,type:k,data,status});res.status(201).json({id:o.id,status});};

exports.refreshVerification=async(req,res)=>{
 const k=verificationKind(req);
 const op=await Operation.findOne({user:req.user.id,type:k,status:'pendente'}).sort({createdAt:-1});
 if(!op){
  const latest=await Operation.findOne({user:req.user.id,type:k}).sort({createdAt:-1});
  need(latest,'Nenhuma análise encontrada',404);
  return res.json({status:latest.status});
 }
 const d=op.data;
 const result=k==='oab'?await oab({number:d.number,uf:d.uf,scenario:process.env.MOCK_OAB_SCENARIO||'pending'}):await academic({institution:d.institution,enrollment:d.enrollment,scenario:process.env.MOCK_ACADEMIC_SCENARIO||'pending'});
 need(result.simulated===true&&['pending','approved','rejected'].includes(result.status),'Resposta de verificação inválida',503);
 if(result.status==='pending')return res.json({status:'pendente'});
 const status=result.status==='approved'?'aprovado':'reprovado';
 const updated=await Operation.findOneAndUpdate({_id:op.id,status:'pendente'},{$set:{status}},{new:true});
 need(updated,'Análise já atualizada',409);
 if(status==='aprovado'){
  const patch=k==='oab'?{oab:d.number,oabUf:d.uf,areas:d.areas,oabValidated:true,oabVerifiedName:req.user.name}:{academic:d,academicValidated:true};
  await User.updateOne({_id:req.user.id},{$set:patch});
  if(k==='oab')await require('./officeInvites').autoJoin(await User.findById(req.user.id));
 }
 res.json({status});
};
