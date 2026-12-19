const {User,need}=require('./extendedShared');
exports.location=async(req,res)=>{const {lat,lon,simulated}=req.body||{};need(Number.isFinite(lat)&&Math.abs(lat)<=90&&Number.isFinite(lon)&&Math.abs(lon)<=180,'Localização inválida');await User.updateOne({_id:req.user.id},{$set:{location:{lat,lon,simulated:simulated===true}}});res.json({});};
