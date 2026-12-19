const router=require('express').Router();
router.post('/google/geocode',(req,res)=>{if(typeof req.body?.address!=='string'||!req.body.address.trim())return res.sendStatus(400);res.json({lat:-10.9472,lon:-37.0731,simulated:true});});
router.post('/google/distance',(req,res)=>{const {origin,destination}=req.body||{};if(![origin,destination].every(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180))return res.sendStatus(400);const r=Math.PI/180,a=Math.sin((destination.lat-origin.lat)*r/2)**2+Math.cos(origin.lat*r)*Math.cos(destination.lat*r)*Math.sin((destination.lon-origin.lon)*r/2)**2;res.json({distanceKm:6371*2*Math.asin(Math.sqrt(Math.min(1,a))),simulated:true});});

module.exports=router;
