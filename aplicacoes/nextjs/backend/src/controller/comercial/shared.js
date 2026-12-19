const { User } = require("../../model/usuarios");
const {
  Subscription,
  Course,
  Office,
  Request,
} = require("../../model/comercial");
const { need, validChannels } = require("../../utils/http");
const active = async (u, student = false) => {
 const now=new Date();
 if(await Subscription.exists({user:u.id,status:'ativo',until:{$gt:now},plan:student?'estudante':{$ne:'estudante'}}))return true;
 if(student)return false;
 const office=await Office.findOne({'members.user':u.id,closedAt:null});
 const owner=office?.members.find(m=>m.role==='Proprietário');
 return !!owner&&!!await Subscription.exists({user:owner.user,plan:{$in:['sociedade','sociedade-plus']},status:'ativo',until:{$gt:now}});
};
module.exports={User,Subscription,Course,Office,Request,need,validChannels,active};
