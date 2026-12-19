const {User}=require('../../model/usuarios');
const {Office,Operation,Subscription}=require('../../model/comercial');
async function autoJoin(user){
 if(!user?.roles.includes('Advogado')||!user.oabValidated||!user.oab||!user.oabUf||await Office.exists({'members.user':user.id}))return false;
 const invitations=await Operation.find({type:'invite',status:'pendente','data.email':user.email,'data.oab':user.oab,'data.uf':user.oabUf,'data.expiresAt':{$gt:new Date()}}).sort({createdAt:1}).limit(10);
 for(const op of invitations){
  const office=await Office.findById(op.data.office);
  const owner=office?.members.find(m=>m.role==='Proprietário');
  if(!owner||!await Subscription.exists({user:owner.user,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:new Date()}}))continue;
  let joined;try{joined=await Office.findOneAndUpdate({_id:office.id,'members.user':{$ne:user.id},$expr:{$lt:[{$size:'$members'},5]}},{$push:{members:{user:user.id,name:user.name,role:'Integrante',joinedAt:new Date()}}},{new:true});}catch(e){if(e.code===11000)return false;throw e;}
  if(!joined)continue;
  const committed=await Operation.updateOne({_id:op.id,status:'pendente','data.expiresAt':{$gt:new Date()}},{$set:{status:'aceito'}});
  if(committed.modifiedCount===1)return true;
  await Office.updateOne({_id:office.id},{$pull:{members:{user:user.id}}});
 }
 return false;
}
module.exports={autoJoin};
