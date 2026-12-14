const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { spawn } = require('node:child_process');

test('modo Render usa persistência simulada e mantém painel e API protegidos', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aj-render-test-'));
  const preload = path.join(dir, 'fetch.cjs');
  fs.writeFileSync(preload, `const fs=require('node:fs');global.fetch=async(_url,o)=>{const f=process.env.TEST_DB;if(o.method==='GET')return {ok:true,status:200,json:async()=>fs.existsSync(f)?[{dados:JSON.parse(fs.readFileSync(f,'utf8'))}]:[]};fs.writeFileSync(f,JSON.stringify(JSON.parse(o.body)[0].dados));return {ok:true,status:204}};`);
  const socket = net.createServer();
  await new Promise(resolve => socket.listen(0, '127.0.0.1', resolve));
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const env = { ...process.env, NODE_ENV:'development', MOCK_MODE:'remote', PORT:String(port), FRONTEND_ORIGIN:'https://frontend.example.test', SUPABASE_URL:'https://ficticio.example.test', SUPABASE_SECRET_KEY:'teste-ficticio', MOCK_PANEL_USER:'operador', MOCK_PANEL_PASSWORD:'senha-painel-ficticia-123456789', MOCK_ADMIN_KEY:'chave-admin-ficticia-123456789', MOCK_SEED_PASSWORD:'Testing123', TEST_DB:path.join(dir,'db.json'), NODE_OPTIONS:'--require='+preload };
  let child;
  t.after(() => { if (child) child.kill(); });
  const request = (p, opts={}) => fetch('http://127.0.0.1:'+port+p, opts);
  async function launch(){child=spawn(process.execPath, ['src/index.cjs'], {cwd:path.join(__dirname,'..'),env,stdio:'ignore'});for(let i=0;i<100;i++){try{if((await request('/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,100));}throw Error('Mock não iniciou');}
  await launch();
  assert.equal((await request('/painel')).status,401);
  const auth='Basic '+Buffer.from(env.MOCK_PANEL_USER+':'+env.MOCK_PANEL_PASSWORD).toString('base64');
  assert.equal((await request('/painel',{headers:{authorization:auth}})).status,200);
  assert.equal((await request('/admin/pending')).status,403);
  assert.equal((await request('/admin/state')).status,403);
  const state=await request('/admin/state',{headers:{'x-admin-key':env.MOCK_ADMIN_KEY}});
  assert.equal(state.status,200);
  const data=await state.json();
  assert.equal(data.users.length,3);
  assert.ok(data.users.every(u=>!('hash' in u)&&!('salt' in u)));
  const action={userId:data.users.find(u=>u.email==='maria@example.test').id,method:'PATCH',path:'/v1/preferences',body:{time:'17h'}};
  const actionOpts={method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(action)};
  assert.equal((await request('/admin/action',actionOpts)).status,403);
  assert.equal((await request('/admin/action',{...actionOpts,headers:{...actionOpts.headers,'x-admin-key':env.MOCK_ADMIN_KEY}})).status,200);

  const h={origin:env.FRONTEND_ORIGIN,'content-type':'application/json'};
  const login=await request('/v1/login',{method:'POST',headers:h,body:JSON.stringify({email:'maria@example.test',password:'Testing123'})});
  assert.equal(login.status,200);
  const cookie=login.headers.get('set-cookie');assert.match(cookie,/SameSite=None/);assert.match(cookie,/Secure/);
  assert.equal((await (await request('/v1/preferences',{headers:{origin:env.FRONTEND_ORIGIN,cookie}})).json()).time,'17h');
  assert.equal((await request('/v1/preferences',{method:'PATCH',headers:{...h,cookie},body:JSON.stringify({time:'18h'})})).status,200);
  const old=child;child=null;old.kill();await new Promise(resolve=>old.once('exit',resolve));
  await launch();
  const login2=await request('/v1/login',{method:'POST',headers:h,body:JSON.stringify({email:'maria@example.test',password:'Testing123'})});
  const preferences=await request('/v1/preferences',{headers:{origin:env.FRONTEND_ORIGIN,cookie:login2.headers.get('set-cookie')}});
  assert.equal((await preferences.json()).time,'18h');
});
