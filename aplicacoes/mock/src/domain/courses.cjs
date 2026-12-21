module.exports=function courses({route,method,parts,u,db,need,course,active}){
 if(route!=='courses')return undefined;
 if(method==='GET'){
  if(parts[2]){const c=db.courses.find(c=>c.id===parts[2]);need(c,'Curso inexistente',404);return{data:course(c,u)};}
  return{data:db.courses.map(c=>course(c,u))};
 }
 if(method==='POST'&&parts.length===4&&parts[3]==='access'){
  const c=db.courses.find(c=>c.id===parts[2]);need(c,'Curso inexistente',404);
  need(u.academicValidated&&active(u,true),'Acesso educacional não autorizado',403);
  need(process.env.NODE_ENV!=='production','Integração educacional real não configurada',503);
  const configured=process.env.MOCK_COURSE_ACCESS_URL;
  let url=null;
  if(configured){try{url=new URL(configured);}catch{need(false,'Destino educacional inválido',503);}
   need(url.protocol==='https:'&&!url.username&&!url.password,'Destino educacional inválido',503);}
  return{data:{url:url?.href||null,accessGranted:true,simulated:true}};
 }
 return undefined;
};
