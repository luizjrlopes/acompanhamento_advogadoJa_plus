const router=require('express').Router();
router.post('/courses/access',(req,res)=>{
 const {courseId,userId}=req.body||{};
 if(![courseId,userId].every(v=>typeof v==='string'&&/^[a-f0-9]{24}$/i.test(v)))return res.sendStatus(400);
 if(process.env.NODE_ENV==='production')return res.sendStatus(503);
 const configured=process.env.MOCK_COURSE_ACCESS_URL;
 if(!configured)return res.json({accessGranted:true,simulated:true});
 let url;try{url=new URL(configured);}catch{return res.sendStatus(503);}
 if(url.protocol!=='https:'||url.username||url.password)return res.sendStatus(503);
 res.json({url:url.href,accessGranted:true,simulated:true});
});
router.post('/courses/module',(req,res)=>{
 const {courseId,userId,index}=req.body||{};
 if(process.env.NODE_ENV==='production')return res.sendStatus(503);
 if(![courseId,userId].every(v=>typeof v==='string'&&/^[a-f0-9]{24}$/i.test(v))||!Number.isInteger(index)||index<0)return res.sendStatus(400);
 const status=process.env.MOCK_COURSE_SCENARIO||'completed';
 if(status==='failure')return res.status(503).json({message:'Aula simulada indisponível'});
 if(status!=='completed')return res.status(409).json({message:'Aula ainda não concluída'});
 res.json({courseId,userId,index,completed:true,simulated:true});
});
module.exports=router;
