Object.assign(exports,require('./availability'),require('./courses'),require('./office'),require('./professionals'),require('./requests'));
exports.checkout=async(req,res)=>{
 const {plan,method,consent}=req.body||{};
 const catalog={'advogado-essencial':2990,'advogado-plus':9990,'sociedade':13990,'sociedade-plus':19990,'estudante':1990};
 const {need,Subscription}=require('./shared');
 need(!req.user.deletionRequestedAt&&!req.user.accountDeletedAt,'Exclusão da conta em andamento',403);
 need(Object.hasOwn(catalog,plan)&&['cartao','pix'].includes(method),'Plano ou método inválido');
 need(plan==='estudante'?req.user.roles.includes('Estudante')&&req.user.academicValidated:req.user.roles.includes('Advogado')&&req.user.oabValidated,'Elegibilidade não confirmada',403);
 need(process.env.NODE_ENV!=='production'&&process.env.MOCK_PAYMENT_ENABLED==='true','Pagamento simulado não habilitado',503);
 need(method!=='cartao'||consent===true,'Consentimento de renovação obrigatório');
 need(!await Subscription.exists({user:req.user.id,plan,status:'ativo',until:{$gt:new Date()}}),'Plano já ativo',409);
 const {Operation}=require('../../model/comercial');
 const id=require('node:crypto').randomBytes(12).toString('hex');
 let op;
 try{op=await Operation.findOneAndUpdate({_id:id,user:req.user.id,type:'checkout'},{$setOnInsert:{data:{plan,method,amountCents:catalog[plan],currency:'BRL',simulated:true,renew:method==='cartao'},status:'pendente'}},{upsert:true,new:true,setDefaultsOnInsert:true});}
 catch(e){if(e.code!==11000)throw e;op=await Operation.findOne({_id:id,user:req.user.id,type:'checkout'});}
 need(op,'Operação indisponível',409);
 res.json({id:op.id,status:op.status,simulated:true});
};

exports.confirmCheckout=async(req,res)=>{
 const {need,Subscription}=require('./shared');
 const {Operation}=require('../../model/comercial');
 need(process.env.NODE_ENV!=='production'&&process.env.MOCK_PAYMENT_ENABLED==='true','Pagamento simulado não habilitado',503);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Operação inválida');
 const op=await Operation.findOne({_id:req.params.id,user:req.user.id,type:'checkout'});
 need(op&&op.data.simulated===true,'Operação inexistente',404);
 if(op.status==='pendente')await require('../../utils/mockIntegration').call('payments/confirm',{operationId:op.id,amountCents:op.data.amountCents});
 const updated=await Operation.findById(op.id);
 const sub=await Subscription.findById(op.id);
 res.json({id:op.id,status:sub?.status==='ativo'&&sub.until>new Date()?'ativo':updated.status,simulated:true});
};
