const {Course,need,active}=require('./shared');
const courseView = (c, access) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  accessible: access,
});
exports.courses = async (req, res) => {
  const access = req.user.academicValidated && (await active(req.user, true));
  if (req.params.id) {
    const c = await Course.findById(req.params.id);
    need(c, "Curso inexistente", 404);
    return res.json(courseView(c, access));
  }
  const courses=await Course.find().limit(100);
  res.json(courses.map(c=>courseView(c,access)));
};

exports.accessCourse=async(req,res)=>{
 need(req.user.academicValidated&&await active(req.user,true),'Acesso educacional não autorizado',403);
 need(/^[a-f0-9]{24}$/i.test(req.params.id),'Curso inválido');
 const course=await Course.findById(req.params.id);
 need(course,'Curso inexistente',404);
 need(process.env.NODE_ENV!=='production','Integração educacional real não configurada',503);
 const result=await require('../../utils/mockIntegration').call('courses/access',{courseId:course.id,userId:req.user.id});
 need(result.simulated===true&&result.accessGranted===true,'Acesso educacional não confirmado',503);
 let url=null;
 if(result.url){try{url=new URL(result.url);}catch{need(false,'Destino educacional inválido',503);}
 need(url.protocol==='https:'&&!url.username&&!url.password,'Destino educacional inválido',503);}
 res.json({url:url?.href||null,accessGranted:true,simulated:true});
};
