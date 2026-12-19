const router=require('express').Router();
// Identidades fixas de laboratório: o Mock não emite sessão comercial.
router.post('/social/:provider',(req,res)=>{
  if(process.env.NODE_ENV==='production')return res.sendStatus(503);
  const provider=req.params.provider;
  if(!['google','apple'].includes(provider))return res.sendStatus(404);
  const scenario=req.body?.scenario||'success';
  if(!['success','returning','existing-email','missing-name','missing-email','unverified','apple-relay','cancel','failure'].includes(scenario))return res.sendStatus(400);
  if(scenario==='apple-relay'&&provider!=='apple')return res.sendStatus(400);
  if(scenario==='cancel')return res.json({kind:'cancelled'});
  if(scenario==='failure')return res.status(503).json({kind:'failure'});
  const subject=scenario==='returning'?'success':scenario;
  const email=['missing-email','returning'].includes(scenario)?null:scenario==='existing-email'?'maria@example.test':provider==='apple'?`apple-${subject}@privaterelay.appleid.com`:`google-${subject}@example.test`;
  res.json({kind:'identity',provider,subject:`mock:${provider}:${subject}`,email,name:['missing-name','returning'].includes(scenario)?null:'Pessoa de demonstração',emailVerified:scenario!=='unverified'&&scenario!=='missing-email',simulated:true});
});
module.exports=router;
