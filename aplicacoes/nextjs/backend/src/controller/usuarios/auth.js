const {bcrypt,User,Session,readSession,issue,cookieName,options,need,legal,email,destination}=require('./shared');
exports.legal=async(req,res)=>{const role=req.query?.role==='Advogado'?'Advogado':'Cliente';res.json(await legal.documents(role));};
exports.session=async(req,res)=>{const s=await readSession(req);res.json(s?{status:s.user.registrationComplete===false?'registration_pending':s.user.confirmed?'authenticated':'unconfirmed',user:{id:s.user.id,name:s.user.name,roles:s.user.roles,studentAccess:await require('../comercial/shared').active(s.user,true),email:s.user.email}}:{status:'anonymous',user:null});};
exports.login=async(req,res)=>{const {email:e,password}=req.body||{};need(typeof password==='string'&&Buffer.byteLength(password)<=72,'Credenciais inválidas');const u=await User.findOne({email:email(e)}).select('+passwordHash');if(!u||!u.passwordHash||!await bcrypt.compare(password,u.passwordHash))return res.json({kind:'invalid'});if(!u.confirmed)return res.json({kind:'unconfirmed',email:u.email});await issue(u,res);res.json({kind:'authenticated',destination:destination(u)});};
exports.logout=async(req,res)=>{await Session.deleteOne({_id:req.session.id});res.clearCookie(cookieName,options());res.json({});};
exports.logoutAll=async(req,res)=>{await Session.deleteMany({user:req.user.id});res.clearCookie(cookieName,options());res.json({});};


