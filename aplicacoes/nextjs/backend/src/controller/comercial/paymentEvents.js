const crypto=require('node:crypto');
const {Operation,Subscription}=require('../../model/comercial');
const {need}=require('../../utils/http');
function nextMonth(date){
 const until=new Date(date),day=until.getUTCDate();
 until.setUTCDate(1);until.setUTCMonth(until.getUTCMonth()+1);
 const last=new Date(Date.UTC(until.getUTCFullYear(),until.getUTCMonth()+1,0)).getUTCDate();
 until.setUTCDate(Math.min(day,last));return until;
}
exports.handle=async(req,res)=>{
 need(process.env.NODE_ENV!=='production'&&process.env.MOCK_PAYMENT_ENABLED==='true','Pagamento simulado indisponível',503);
 const b=req.body||{},key=process.env.MOCK_INTEGRATION_KEY||'';
 need(key.length>=24&&typeof b.operationId==='string'&&/^[a-f0-9]{24}$/i.test(b.operationId)&&Number.isSafeInteger(b.amountCents)&&['approved','pending','rejected','expired'].includes(b.status)&&b.simulated===true&&typeof b.signature==='string'&&/^[a-f0-9]{64}$/.test(b.signature),'Evento inválido',403);
 const expected=crypto.createHmac('sha256',key).update(b.operationId+':'+b.amountCents+':'+b.status).digest();
 need(crypto.timingSafeEqual(expected,Buffer.from(b.signature,'hex')),'Assinatura inválida',403);
 const op=await Operation.findOne({_id:b.operationId,type:'checkout'});
 need(op&&op.data.amountCents===b.amountCents&&op.data.simulated===true,'Operação desconhecida',404);
 if(b.status==='pending')return res.json({status:op.status});
 if(b.status==='rejected'||b.status==='expired'){
  await Operation.updateOne({_id:op.id,status:'pendente'},{$set:{status:b.status==='expired'?'expirado':'recusado'}});
  return res.json({status:(await Operation.findById(op.id)).status});
 }
 need(op.status==='pendente'||op.status==='aceito','Operação encerrada',409);
 const existing=await Subscription.findById(op.id);
 if(existing)return res.json({status:'aceito',subscriptionId:existing.id});
 const now=new Date();
 const account=await require('../../model/usuarios').User.findById(op.user);need(account&&!account.deletionRequestedAt&&!account.accountDeletedAt,'Conta em exclusão',409);
 need(!await Subscription.exists({user:op.user,plan:op.data.plan,status:'ativo',until:{$gt:now},_id:{$ne:op.id}}),'Plano já ativo',409);
 let sub;
 try{sub=await Subscription.findOneAndUpdate({_id:op.id,user:op.user},{$setOnInsert:{plan:op.data.plan,status:'ativo',until:nextMonth(now),renew:op.data.renew===true,method:op.data.method,amountCents:op.data.amountCents,currency:'BRL',startedAt:now}},{upsert:true,new:true,setDefaultsOnInsert:true});}
 catch(e){if(e.code!==11000)throw e;sub=await Subscription.findOne({_id:op.id,user:op.user});}
 need(sub,'Assinatura indisponível',409);
 await Operation.updateOne({_id:op.id,status:'pendente'},{$set:{status:'aceito'}});
 res.json({status:'aceito',subscriptionId:sub.id});
};
