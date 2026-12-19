require("dotenv").config();
const express=require('express');const path=require('node:path');const crypto=require('node:crypto');const {createDomain}=require('./domain.cjs');
async function start(){
if(process.env.NODE_ENV==='production')throw new Error('Mock proibido em produção');
const admin=process.env.MOCK_ADMIN_KEY,password=process.env.MOCK_SEED_PASSWORD;
if(!admin||admin.length<24||!password||password.length<8)throw new Error('Defina chave de operador (mínimo 24 caracteres) e senha fictícia (mínimo 8).');
const remote=process.env.MOCK_MODE==='remote';
if(process.env.MOCK_MODE && !['local','remote'].includes(process.env.MOCK_MODE))throw new Error('Modo Mock inválido');
const origin=process.env.FRONTEND_ORIGIN||'http://localhost:3000';
const dataFile=path.join(__dirname,'../dados/runtime/base.json');
if(remote){
 let u;try{u=new URL(origin);}catch{throw new Error('FRONTEND_ORIGIN inválida');}
 if(u.protocol!=='https:'||u.origin!==origin||!process.env.SUPABASE_URL||!process.env.SUPABASE_SECRET_KEY||!process.env.MOCK_PANEL_USER||!process.env.MOCK_PANEL_PASSWORD||process.env.MOCK_PANEL_PASSWORD.length<24)throw new Error('Configuração de homologação remota incompleta');
}
const domain=remote?await require('./supabase.cjs').createRemoteDomain(createDomain,password):createDomain(dataFile,password);const app=express();app.disable('x-powered-by');app.use(express.json({limit:'2mb'}));
app.use('/v1',require('cors')({origin,credentials:true}));
const equal=(a,b)=>typeof a==='string'&&Buffer.byteLength(a)===Buffer.byteLength(b)&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
app.use('/integrations',require('./integrations.cjs'));app.get('/health',(_req,res)=>res.json(require('./health.cjs').health()));
function panelAuth(req,res,next){
 if(remote){const raw=req.headers.authorization||'';let credentials='';if(raw.startsWith('Basic '))credentials=Buffer.from(raw.slice(6),'base64').toString('utf8');if(!equal(credentials,process.env.MOCK_PANEL_USER+':'+process.env.MOCK_PANEL_PASSWORD)){res.set('WWW-Authenticate','Basic realm="Mock homologacao"');return res.sendStatus(401);}}
 res.set('Cache-Control','no-store');next();
}
app.get(['/painel','/painel/','/painel/index.html','/painel/central.html'],panelAuth,(_req,res)=>{
 const html=require('node:fs').readFileSync(path.join(__dirname,'../public/painel/index.html'),'utf8').replace('__MOCK_FRONTEND_ORIGIN__',JSON.stringify(origin).replaceAll('<','\\u003c'));
 return res.type('html').send(html);
});
for(const asset of ['projecao.js','app.js','admin-backend.js'])app.get('/painel/'+asset,panelAuth,(_req,res)=>res.sendFile(path.join(__dirname,'../public/painel',asset)));
app.use('/admin',(req,res,next)=>{res.set('Cache-Control','no-store');if(!equal(req.headers['x-admin-key'],admin))return res.status(403).json({message:'Acesso negado'});next();});
app.get('/admin/outbox',(_req,res)=>res.json(require('./integrations/mail.cjs').outbox.slice(-100).reverse()));
app.use('/admin/backend',require('./backendAdmin.cjs'));
app.get('/admin/state',async(_req,res,next)=>{try{res.json(await domain.adminSnapshot());}catch(e){next(e);}});
app.post('/admin/migrate',async(req,res,next)=>{try{res.json(await domain.migrateLegacy(req.body));}catch(e){next(e);}});
app.post('/admin/action',async(req,res,next)=>{try{res.json(await domain.adminActAs(req.body));}catch(e){next(e);}});
app.post('/admin/users',async(req,res,next)=>{try{res.json(await domain.adminCreateUser(req.body));}catch(e){next(e);}});
app.post('/admin/availability',async(req,res,next)=>{try{res.json(await domain.adminSetAvailability(req.body));}catch(e){next(e);}});
app.post('/admin/notifications/read',async(req,res,next)=>{try{res.json(await domain.adminReadNotification(req.body));}catch(e){next(e);}});
app.get('/admin/pending',async(_req,res,next)=>{try{res.json(await domain.pending());}catch(e){next(e);}});app.post('/admin/resolve',async(req,res,next)=>{try{res.json(await domain.resolve(req.body.id,req.body.result));}catch(e){next(e);}});
app.use('/v1',async(req,res,next)=>{if(req.headers.origin&&req.headers.origin!==origin)return res.status(403).json({message:'Origem não autorizada'});if(!['GET','HEAD'].includes(req.method)&&req.headers.origin!==origin)return res.status(403).json({message:'Origem obrigatória'});try{const sid=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('aj_mock_session='))?.slice(16);const r=await domain.dispatch(req.method,req.originalUrl,req.body,sid);if(r.cookie)res.cookie('aj_mock_session',r.cookie,{httpOnly:true,sameSite:remote?'none':'strict',secure:remote,path:'/',maxAge:86400000});if(r.clearCookie)res.clearCookie('aj_mock_session',{httpOnly:true,sameSite:remote?'none':'strict',secure:remote,path:'/'});res.json(r.data);}catch(e){next(e);}});
app.use((error,_req,res,_next)=>res.status(error.status||500).json({message:error.status?error.message:'Falha interna'}));
if(remote){
 const port=Number(process.env.PORT||10000);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT inválida');
 app.listen(port,'0.0.0.0',()=>console.log('Mock de homologação iniciado'));
}else app.listen(3003,'127.0.0.1',()=>console.log('Mock: http://localhost:3003/painel'));
}
start().catch(()=>{console.error('Falha ao iniciar o Mock. Verifique configuração e persistência.');process.exitCode=1;});
