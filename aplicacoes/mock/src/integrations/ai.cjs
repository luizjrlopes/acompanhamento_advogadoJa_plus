const router=require('express').Router();
router.post('/ai/search',(req,res)=>{
 const {query,tribunal,area}=req.body||{};
 if(process.env.NODE_ENV==='production')return res.sendStatus(503);
 if(typeof query!=='string'||query.trim().length<3||query.length>600||typeof tribunal!=='string'||tribunal.length>80||typeof area!=='string'||area.length>80)return res.sendStatus(400);
 const scenario=process.env.MOCK_AI_SCENARIO||'results';
 if(scenario==='failure')return res.status(503).json({message:'Pesquisa simulada indisponível'});
 if(!['results','empty'].includes(scenario))return res.sendStatus(503);
 const results=scenario==='empty'||!!tribunal.trim()?[]:[{id:'demo-001',title:'Decisão fictícia de demonstração',court:'Tribunal fictício',reference:'DEMO-001',summary:'Síntese ilustrativa sem valor jurídico. Consulte fontes oficiais antes de utilizar qualquer informação.',sourceUrl:null,simulated:true}];
 res.json({results,simulated:true,notice:'Resultados fictícios para demonstração. Não representam jurisprudência real.'});
});
module.exports=router;
