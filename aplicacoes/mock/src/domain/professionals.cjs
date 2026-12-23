module.exports=function professionals({route,method,parts,q,u,db,role,need,findUser,eligible,professional}){
 if(route==='professionals'&&method==='GET'){role(u,'Cliente');if(parts[2]){const p=findUser(parts[2]);need(p&&eligible(p),'Profissional não encontrado',404);return{data:professional(p,u)};}const radius=Number(q.get('radius')||10);need(Number.isInteger(radius)&&radius>=0&&radius<=4178,'Raio inválido');const areas=(q.get('areas')||'').split(',').filter(Boolean);const type=q.get('type')||'Todos';return{data:db.users.filter(p=>p.id!==u.id&&eligible(p)).map(p=>professional(p,u)).filter(p=>p.distanceKm!==null&&p.distanceKm<=radius&&(!areas.length||p.areas.some(a=>areas.includes(a)))&&(type==='Todos'||p.types.includes(type))&&(q.get('online')!=='true'||p.online))};}
 return undefined;
};
