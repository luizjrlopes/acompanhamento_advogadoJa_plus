const {Subscription,Operation,need}=require('./extendedShared');
exports.cancelRenewal=async(req,res)=>{const s=await Subscription.findOneAndUpdate({_id:req.params.id,user:req.user.id,status:'ativo',until:{$gt:new Date()}},{$set:{renew:false}});need(s,'Assinatura inexistente',404);res.json({});};

exports.paymentHistory=async(req,res)=>{
 const rows=await Operation.find({user:req.user.id,type:'checkout'}).sort({createdAt:-1}).limit(100);
 res.json(rows.map(o=>({id:o.id,plan:o.data.plan,method:o.data.method,amountCents:o.data.amountCents,currency:o.data.currency,status:o.status,createdAt:o.createdAt})));
};
