const crypto=require('node:crypto');
const {User}=require('../../model/usuarios');
const {Subscription,Office,Operation}=require('../../model/comercial');
const {need,text}=require('../../utils/http');
const {call}=require('../../utils/mockIntegration');
const view=o=>({id:o.id,query:o.data.query||'',results:o.data.results||[],saved:o.data.saved===true,createdAt:o.createdAt});
async function entitlement(user){
 need(user.roles.includes('Advogado')&&user.oabValidated,'Acesso profissional não autorizado',403);
 const now=new Date();
 const office=await Office.findOne({'members.user':user.id});
 if(office){
  const owner=office.members.find(m=>m.role==='Proprietário');
  if(owner){const shared=await Subscription.findOne({user:owner.user,plan:'sociedade-plus',status:'ativo',until:{$gt:now}}).sort({until:-1});if(shared)return {subscription:shared,limit:200,pool:'escritorio'};}
 }
 const own=await Subscription.findOne({user:user.id,plan:'advogado-plus',status:'ativo',until:{$gt:now}}).sort({until:-1});
 need(own,'Plano Plus ativo obrigatório',403);
 return {subscription:own,limit:100,pool:'individual'};
}
exports.status=async(req,res)=>{
 const {subscription,limit,pool}=await entitlement(req.user);
 res.json({limit,remaining:Math.max(0,limit-(subscription.aiQueryIds||[]).length),nextResetAt:subscription.until,pool,historyEnabled:req.user.aiHistoryEnabled===true,simulated:true});
};
exports.history=async(req,res)=>{
 await entitlement(req.user);
 const filter={user:req.user.id,type:'ai-query',status:'concluido'};
 if(req.user.aiHistoryEnabled!==true)filter['data.saved']=true;
 const rows=await Operation.find(filter).sort({createdAt:-1}).limit(100);
 res.json(rows.map(view));
};
exports.setHistory=async(req,res)=>{
 need(typeof req.body?.enabled==='boolean','Preferência inválida');
 const u=await User.findByIdAndUpdate(req.user.id,{$set:{aiHistoryEnabled:req.body.enabled}},{new:true});
 res.json({enabled:u.aiHistoryEnabled});
};
exports.search=async(req,res)=>{
 const b=req.body||{};
 need(text(b.query,600)&&b.query.trim().length>=3&&typeof b.tribunal==='string'&&b.tribunal.length<=80&&typeof b.area==='string'&&b.area.length<=80,'Pesquisa inválida');
 need(typeof b.key==='string'&&/^[a-zA-Z0-9-]{8,100}$/.test(b.key),'Chave da consulta inválida');
 need(process.env.NODE_ENV!=='production','Provedor jurídico real não configurado',503);
 const {subscription,limit}=await entitlement(req.user);
 const id=crypto.createHash('sha256').update(req.user.id+':'+b.key).digest('hex').slice(0,24);
 let op=await Operation.findById(id);
 if(op){need(String(op.user)===req.user.id&&op.type==='ai-query','Consulta indisponível',409);if(op.status==='concluido')return res.json({...view(op),simulated:true});need(false,'Consulta em processamento ou indisponível',409);}
 need(!(subscription.aiQueryIds||[]).includes(id),'Consulta já consumida',409);
 need((subscription.aiQueryIds||[]).length<limit,'Créditos esgotados',409);
 try{op=await Operation.create({_id:id,user:req.user.id,type:'ai-query',status:'processando',data:{query:req.user.aiHistoryEnabled?b.query.trim():'',saved:false,results:[]}});}catch(e){if(e.code===11000)need(false,'Consulta em processamento',409);throw e;}
 let result;
 try{result=await call('ai/search',{query:b.query.trim(),tribunal:b.tribunal,area:b.area});need(result.simulated===true&&Array.isArray(result.results)&&result.results.length<=20&&result.results.every(x=>x.simulated===true&&typeof x.title==='string'&&x.sourceUrl===null),'Resposta simulada inválida',503);}
 catch(e){await Operation.deleteOne({_id:id,status:'processando'});throw e;}
 const updated=await Subscription.findOneAndUpdate({_id:subscription.id,status:'ativo',until:{$gt:new Date()},aiQueryIds:{$ne:id},$expr:{$lt:[{$size:{$ifNull:['$aiQueryIds',[]]}},limit]}},{$addToSet:{aiQueryIds:id}},{new:true});
 if(!updated){await Operation.deleteOne({_id:id,status:'processando'});need(false,'Créditos esgotados ou assinatura vencida',409);}
 op=await Operation.findByIdAndUpdate(id,{$set:{status:'concluido','data.results':result.results,'data.notice':result.notice}},{new:true});
 res.json({...view(op),notice:result.notice,simulated:true});
};
exports.save=async(req,res)=>{
 await entitlement(req.user);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Consulta inválida');
 const saved=req.body?.saved;need(typeof saved==='boolean','Estado inválido');
 const op=await Operation.findOneAndUpdate({_id:req.params.id,user:req.user.id,type:'ai-query',status:'concluido'},{$set:{'data.saved':saved}},{new:true});
 need(op,'Consulta inexistente',404);res.json(view(op));
};
exports.remove=async(req,res)=>{
 await entitlement(req.user);
 need(req.params.id==='all'||/^[a-f0-9]{24}$/i.test(req.params.id),'Consulta inválida');
 const filter={user:req.user.id,type:'ai-query'};
 if(req.params.id!=='all')filter._id=req.params.id;
 await Operation.deleteMany(filter);res.json({});
};
