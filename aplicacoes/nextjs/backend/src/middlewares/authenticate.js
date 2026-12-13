const jwt=require('jsonwebtoken');const {User,Session}=require('../model/usuarios');const {fail}=require('../utils/http');
const cookieName='aj_backend_session';
const options=()=>({httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',path:'/'});
async function readSession(req){const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1);if(!raw)return null;let payload;try{payload=jwt.verify(raw,process.env.JWT_SECRET,{algorithms:['HS256'],issuer:'advogadoja-backend',audience:'advogadoja-web'});}catch{return null;}const s=await Session.findOne({_id:payload.jti,user:payload.sub,expiresAt:{$gt:new Date()}});if(!s)return null;const user=await User.findById(s.user);return user?.confirmed?{user,session:s}:null;}
async function authenticate(req,res,next){const s=await readSession(req);if(!s)fail(401,'Sessão expirada');req.user=s.user;req.session=s.session;next();}
const role=r=>(req,res,next)=>{if(!req.user.roles.includes(r))fail(403,'Acesso não permitido');next();};
async function issue(user,res){const s=await Session.create({user:user.id,expiresAt:new Date(Date.now()+86400000)});const token=jwt.sign({},process.env.JWT_SECRET,{algorithm:'HS256',subject:user.id,jwtid:s.id,expiresIn:'24h',issuer:'advogadoja-backend',audience:'advogadoja-web'});res.cookie(cookieName,token,{...options(),maxAge:86400000});}
module.exports={authenticate,readSession,role,issue,cookieName,options};
