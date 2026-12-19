const {Office,Operation,Subscription,Request,need,text,officeInvite,officeView}=require('./extendedShared');
const activeOffice=async o=>{const owner=o.members.find(m=>m.role==='Proprietário');return !!owner&&!!await Subscription.exists({user:owner.user,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:new Date()}});};
const officeFields=require('./officeFields');
exports.createOffice=async(req,res)=>{
 const u=req.user,b=req.body||{};
 need(Object.keys(b).every(k=>['name','modality','address','cnpj'].includes(k)),'Campo inválido');
 need(u.oabValidated&&await Subscription.exists({user:u.id,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:new Date()}}),'Plano de sociedade obrigatório',403);
 need(!await Office.exists({'members.user':u.id}),'Já possui vínculo',409);
 need(text(b.name,200)&&['Físico','Digital'].includes(b.modality),'Dados inválidos');
 const address=officeFields.address(b.address,b.modality==='Físico'),cnpj=officeFields.cnpj(b.cnpj);
 const o=await Office.create({name:b.name.trim(),modality:b.modality,address,cnpj,cnpjVerified:false,distribution:'Manual',members:[{user:u.id,name:u.name,role:'Proprietário',joinedAt:new Date()}]});
 await Operation.create({user:u.id,type:'office-action',status:'concluido',data:{office:o.id,action:'create'}});
 res.status(201).json(officeView(o));
};
exports.updateOffice=async(req,res)=>{
 const b=req.body||{},allowed=['name','modality','distribution','address','cnpj','password'];
 need(Object.keys(b).some(k=>k!=='password')&&Object.keys(b).every(k=>allowed.includes(k)),'Campo inválido');
 const current=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}}});
 need(current,'Acesso não permitido',403);need(await activeOffice(current),'Plano de sociedade ativo obrigatório',403);
 const actor=current.members.find(m=>String(m.user)===req.user.id);
 need(actor.role==='Proprietário'||!Object.keys(b).some(k=>['name','modality','cnpj'].includes(k)),'Somente o proprietário altera identidade do escritório',403);
 if(['name','modality','cnpj'].some(k=>k in b)){const u=await require('../../model/usuarios').User.findById(req.user.id).select('+passwordHash');need(typeof b.password==='string'&&u.passwordHash&&await require('bcryptjs').compare(b.password,u.passwordHash),'Reautenticação necessária',403);}
 const patch={};
 if('name'in b){need(text(b.name,200),'Nome inválido');patch.name=b.name.trim();}
 if('modality'in b){need(['Físico','Digital'].includes(b.modality),'Modalidade inválida');patch.modality=b.modality;}
 if('distribution'in b){need(['Manual','Especialidade','Disponibilidade','Rodízio'].includes(b.distribution),'Distribuição inválida');patch.distribution=b.distribution;}
 if('address'in b)patch.address=officeFields.address(b.address,(patch.modality||current.modality)==='Físico');
 if('cnpj'in b){patch.cnpj=officeFields.cnpj(b.cnpj);patch.cnpjVerified=false;}
 if((patch.modality||current.modality)==='Físico'&&!('address'in patch))officeFields.address(current.address,true);
 const o=await Office.findByIdAndUpdate(current.id,{$set:patch},{new:true,runValidators:true});
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:o.id,action:'update',fields:Object.keys(patch)}});
 res.json(officeView(o));
};
exports.invite=async(req,res)=>{const b=req.body||{};need(text(b.email,254)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)&&text(b.oab,20)&&/^[A-Z]{2}$/.test(b.uf),'Convite inválido');const o=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}}});need(o,'Acesso não permitido',403);need(await activeOffice(o),'Plano de sociedade ativo obrigatório',403);need(o.members.length<5,'Limite da equipe atingido',409);const invitation=await Operation.create({user:req.user.id,type:'invite',data:{office:o.id,email:b.email.toLowerCase(),oab:b.oab,uf:b.uf,expiresAt:new Date(Date.now()+72*3600000)}});try{await officeInvite({email:b.email.toLowerCase(),office:o.name,invitationId:invitation.id});}catch(e){await Operation.updateOne({_id:invitation.id},{$set:{status:'falha'}});throw e;}const recipient=await require('../../model/usuarios').User.findOne({email:b.email.toLowerCase()});if(recipient)await require('./officeInvites').autoJoin(recipient);res.json({id:invitation.id});};

exports.invitations=async(req,res)=>{need(req.user.roles.includes('Advogado'),'Acesso não permitido',403);const rows=await Operation.find({type:'invite',status:'pendente','data.email':req.user.email,'data.expiresAt':{$gt:new Date()}}).sort({createdAt:-1}).limit(50);res.json(rows.map(x=>({id:x.id,officeId:x.data.office,expiresAt:x.data.expiresAt})));};
exports.respondInvitation=async(req,res)=>{need(req.user.roles.includes('Advogado'),'Acesso não permitido',403);const decision=req.params.action;need(['accept','reject'].includes(decision),'Ação inválida',404);const op=await Operation.findOne({_id:req.params.id,type:'invite',status:'pendente','data.email':req.user.email,'data.expiresAt':{$gt:new Date()}});need(op,'Convite inexistente ou expirado',404);if(decision==='reject'){const changed=await Operation.updateOne({_id:op.id,status:'pendente'},{$set:{status:'recusado'}});need(changed.modifiedCount===1,'Convite alterado',409);return res.json({status:'recusado'});}need(req.user.oabValidated&&req.user.oab===op.data.oab&&req.user.oabUf===op.data.uf,'OAB do convite não corresponde à conta validada',403);need(!await Office.exists({'members.user':req.user.id}),'Já possui vínculo ativo',409);const target=await Office.findById(op.data.office);need(target&&await activeOffice(target),'Plano de sociedade ativo obrigatório',403);const office=await Office.findOneAndUpdate({_id:op.data.office,'members.user':{$ne:req.user.id},$expr:{$lt:[{$size:'$members'},5]}},{$push:{members:{user:req.user.id,name:req.user.name,role:'Integrante',joinedAt:new Date()}}},{new:true});need(office,'Escritório indisponível ou equipe completa',409);const committed=await Operation.updateOne({_id:op.id,status:'pendente','data.expiresAt':{$gt:new Date()}},{$set:{status:'aceito'}});if(committed.modifiedCount!==1){await Office.updateOne({_id:office.id},{$pull:{members:{user:req.user.id}}});need(false,'Convite alterado durante o aceite',409);}res.json(officeView(office));};

exports.sentInvitations=async(req,res)=>{
 const o=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:{$in:['Proprietário','Administrador']}}}});
 need(o,'Acesso não permitido',403);
 const rows=await Operation.find({type:'invite','data.office':o.id}).sort({createdAt:-1}).limit(100);
 res.json(rows.map(x=>({id:x.id,email:x.data.email,oab:x.data.oab,uf:x.data.uf,status:x.status,expiresAt:x.data.expiresAt,createdAt:x.createdAt})));
};

exports.memberAction=async(req,res)=>{
 const action=req.params.action,memberId=req.params.memberId;
 need(['promote','demote','leave'].includes(action)&&/^[a-f0-9]{24}$/i.test(memberId),'Ação inválida',404);
 const office=await Office.findOne({'members.user':req.user.id});
 need(office,'Escritório inexistente',404);
 const actor=office.members.find(m=>String(m.user)===req.user.id),target=office.members.find(m=>String(m.user)===memberId);
 need(target,'Integrante inexistente',404);
 if(action==='leave'){
  need(memberId===req.user.id&&actor.role!=='Proprietário','Proprietário deve transferir a titularidade antes de sair',403);
  const changed=await Office.updateOne({_id:office.id,members:{$elemMatch:{user:req.user.id,role:{$ne:'Proprietário'}}}},{$pull:{members:{user:req.user.id}}});
  need(changed.modifiedCount===1,'Vínculo alterado',409);
 }else{
  need(actor.role==='Proprietário'&&memberId!==req.user.id,'Somente proprietário altera funções',403);
  need(await activeOffice(office),'Plano de sociedade ativo obrigatório',403);
  const from=action==='promote'?'Integrante':'Administrador',to=action==='promote'?'Administrador':'Integrante';
  const changed=await Office.updateOne({_id:office.id,members:{$elemMatch:{user:memberId,role:from}}},{$set:{'members.$.role':to}});
  need(changed.modifiedCount===1,'Função alterada',409);
 }
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:office.id,action,memberId}});
 const updated=await Office.findById(office.id);res.json(officeView(updated));
};

async function ownerWithPassword(req){
 const o=await Office.findOne({members:{$elemMatch:{user:req.user.id,role:'Proprietário'}},closedAt:null});
 need(o,'Somente o proprietário pode realizar esta ação',403);
 const u=await require('../../model/usuarios').User.findById(req.user.id).select('+passwordHash');
 need(typeof req.body?.password==='string'&&u.passwordHash&&await require('bcryptjs').compare(req.body.password,u.passwordHash),'Reautenticação necessária',403);
 return o;
}
exports.transferOwner=async(req,res)=>{
 const o=await ownerWithPassword(req),id=req.body?.memberId;
 need(typeof id==='string'&&/^[a-f0-9]{24}$/.test(id)&&id!==req.user.id,'Integrante inválido');
 const member=o.members.find(m=>String(m.user)===id);need(member,'Integrante inexistente',404);
 const candidate=await require('../../model/usuarios').User.findById(id);
 need(candidate?.confirmed&&candidate.roles.includes('Advogado')&&candidate.oabValidated,'Advogado elegível obrigatório',403);
 need(await Subscription.exists({user:id,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:new Date()}}),'Novo proprietário precisa de plano de sociedade ativo',403);
 const changed=await Office.updateOne({_id:o.id,closedAt:null,members:{$elemMatch:{user:req.user.id,role:'Proprietário'}}},{$set:{'members.$[old].role':'Integrante','members.$[next].role':'Proprietário'}},{arrayFilters:[{'old.user':req.user.id,'old.role':'Proprietário'},{'next.user':id}]});
 need(changed.modifiedCount===1,'Titularidade alterada',409);
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:o.id,action:'transfer-owner',memberId:id}});
 res.json(officeView(await Office.findById(o.id)));
};
exports.closeOffice=async(req,res)=>{
 const o=await ownerWithPassword(req),now=new Date();
 const changed=await Office.findOneAndUpdate({_id:o.id,closedAt:null,members:{$elemMatch:{user:req.user.id,role:'Proprietário'}}},{$set:{closedAt:now,formerMembers:o.members,members:[]}},{new:true});
 need(changed,'Escritório já encerrado',409);
 const pending=await Request.find({office:o.id,status:'pendente'}).select('client');
 const {Notification}=require('../../model/comercial');
 for(const r of pending){const changed=await Request.updateOne({_id:r.id,status:'pendente'},{$set:{status:'cancelada',active:false}});if(changed.modifiedCount===1)await Notification.create({user:r.client,title:'Solicitação encerrada',message:'O escritório foi encerrado antes do aceite.',destination:'/cliente/solicitacoes'});}
 await Operation.create({user:req.user.id,type:'office-action',status:'concluido',data:{office:o.id,action:'close'}});
 res.json({status:'encerrado'});
};
