const router=require('express').Router();const crypto=require('node:crypto');
router.post('/payments/confirm',async(req,res)=>{
 const {operationId,amountCents}=req.body||{};
 if(process.env.NODE_ENV==='production'||process.env.MOCK_PAYMENT_ENABLED!=='true')return res.sendStatus(503);
 if(typeof operationId!=='string'||!/^[a-f0-9]{24}$/i.test(operationId)||!Number.isSafeInteger(amountCents)||amountCents<=0)return res.sendStatus(400);
 const status=({approved:'approved',pending:'pending',rejected:'rejected',expired:'expired'})[process.env.MOCK_PAYMENT_SCENARIO||'approved'];
 if(!status)return res.status(503).json({message:'Cenário de pagamento simulado indisponível'});
 const payload=operationId+':'+amountCents+':'+status;
 const signature=crypto.createHmac('sha256',process.env.MOCK_INTEGRATION_KEY).update(payload).digest('hex');
 const event={operationId,amountCents,status,signature,simulated:true};
 let target;try{target=new URL(process.env.MOCK_BACKEND_WEBHOOK_URL||'http://127.0.0.1:3002/v1/payment-events');}catch{return res.sendStatus(503);}
 if(!['http:','https:'].includes(target.protocol)||target.username||target.password||target.pathname!=='/v1/payment-events')return res.sendStatus(503);
 try{const delivered=await fetch(target,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(event),signal:AbortSignal.timeout(10000)});if(!delivered.ok)return res.status(503).json({message:'Evento de pagamento não entregue'});}
 catch{return res.status(503).json({message:'Evento de pagamento indisponível'});}
 res.json(event);
});
module.exports=router;
