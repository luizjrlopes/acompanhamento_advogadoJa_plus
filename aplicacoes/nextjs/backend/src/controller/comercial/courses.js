const {Course,need,active}=require('./shared');
const {Operation}=require('../../model/comercial');
const courseView = (c, access, completed=[]) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  modules: c.modules,
  progress: c.modules.length?Math.round(100*completed.length/c.modules.length):0,
  completedModules: completed,
  accessible: access,
});
exports.courses = async (req, res) => {
  const access =
    req.user.roles.includes("Estudante") && req.user.academicValidated && (await active(req.user, true));
  if (req.params.id) {
    const c = await Course.findById(req.params.id);
    need(c, "Curso inexistente", 404);
    const op=await Operation.findOne({user:req.user.id,type:'course-progress','data.courseId':c.id});
    return res.json(courseView(c, access, op?.data.completed||[]));
  }
  const courses=await Course.find().limit(100);
  const progress=await Operation.find({user:req.user.id,type:'course-progress','data.courseId':{$in:courses.map(c=>c.id)}});
  const byCourse=new Map(progress.map(o=>[String(o.data.courseId),o.data.completed||[]]));
  res.json(courses.map(c=>courseView(c,access,byCourse.get(c.id)||[])));
};

exports.accessCourse=async(req,res)=>{
 need(req.user.roles.includes('Estudante')&&req.user.academicValidated&&await active(req.user,true),'Acesso educacional não autorizado',403);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Curso inválido');
 const course=await Course.findById(req.params.id);
 need(course,'Curso inexistente',404);
 need(process.env.NODE_ENV!=='production','Integração educacional real não configurada',503);
 const result=await require('../../utils/mockIntegration').call('courses/access',{courseId:course.id,userId:req.user.id});
 need(result.simulated===true&&result.accessGranted===true,'Acesso educacional não confirmado',503);
 let url=null;
 if(result.url){try{url=new URL(result.url);}catch{need(false,'Destino educacional inválido',503);}
 need(url.protocol==='https:'&&!url.username&&!url.password,'Destino educacional inválido',503);}
 await Operation.findOneAndUpdate({user:req.user.id,type:'course-progress','data.courseId':course.id},{$setOnInsert:{data:{courseId:course.id,completed:[],accesses:0}}},{upsert:true,new:true,setDefaultsOnInsert:true});
 res.json({url:url?.href||null,accessGranted:true,simulated:true});
};

exports.completeModule=async(req,res)=>{
 need(req.user.roles.includes('Estudante')&&req.user.academicValidated&&await active(req.user,true),'Acesso educacional não autorizado',403);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Curso inválido');
 const course=await Course.findById(req.params.id);need(course,'Curso inexistente',404);
 const index=Number(req.params.index);need(Number.isInteger(index)&&index>=0&&index<course.modules.length,'Módulo inválido');
 const progress=await Operation.findOne({user:req.user.id,type:'course-progress','data.courseId':course.id});
 need(progress,'Acesse o curso antes de registrar o módulo',409);
 need(process.env.NODE_ENV!=='production','Integração educacional real não configurada',503);
 const result=await require('../../utils/mockIntegration').call('courses/module',{courseId:course.id,userId:req.user.id,index});
 need(result.simulated===true&&result.completed===true&&result.courseId===course.id&&result.userId===req.user.id&&result.index===index,'Conclusão não confirmada',503);
 const updated=await Operation.findOneAndUpdate({_id:progress.id},{$addToSet:{'data.completed':index}},{new:true});
 res.json(courseView(course,true,updated.data.completed));
};
