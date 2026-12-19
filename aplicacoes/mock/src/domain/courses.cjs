module.exports=function courses({route,method,parts,u,db,need,course,fail}){
 if(route==='courses'){if(method==='GET'){if(parts[2]){const c=db.courses.find(c=>c.id===parts[2]);need(c,'Curso inexistente',404);return{data:course(c,u)};}return{data:db.courses.map(c=>course(c,u))};}if(method==='POST')fail(503,'Provedor educacional ainda não integrado');}
 return undefined;
};
