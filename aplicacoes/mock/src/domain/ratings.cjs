module.exports=function ratings({route,method,b,u,db,tx,need,event}){
 if(route==='ratings'&&method==='POST')return tx(()=>{const r=db.requests.find(r=>r.id===b.requestId&&r.client===u.id&&r.status==='encerrada');need(r,'Atendimento não elegível',409);need(Number.isInteger(b.score)&&b.score>=1&&b.score<=5&&typeof b.comment==='string'&&b.comment.length<=600,'Avaliação inválida');r.rating={score:b.score,comment:b.comment};event('rating.saved',r.id);return{data:{}};});
 return undefined;
};
