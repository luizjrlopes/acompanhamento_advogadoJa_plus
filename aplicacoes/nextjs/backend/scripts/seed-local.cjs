const http = require('node:http');
const crypto = require('node:crypto');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');

const host = '127.0.0.1';
const port = 3039;
const csrf = crypto.randomBytes(32).toString('hex');
const run = promisify(execFile);
const seedScript = path.join(__dirname, 'homologacao.cjs');
let busy = false;

const page = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>População local · AdvogadoJá</title>
<style>body{font:16px system-ui,sans-serif;max-width:620px;margin:50px auto;padding:20px;color:#172a43}label{display:block;margin:18px 0}input{display:block;width:100%;box-sizing:border-box;padding:11px;margin-top:6px}button{padding:12px 18px;background:#10233f;color:white;border:0;border-radius:6px;cursor:pointer}button:disabled{opacity:.5}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#edf1f6;padding:15px}</style>
<h1>Popular o banco Atlas atual</h1><p>Destino fixo: <strong>advogadoja</strong>. A URI e a senha de teste são usadas apenas neste processo local e não são gravadas em arquivo. O seed preserva registros alheios.</p>
<form id="seed"><label>URI do MongoDB Atlas<input name="uri" type="password" autocomplete="off" required></label><label>Senha das contas fictícias<input name="password" type="password" autocomplete="new-password" minlength="8" required></label><button>Popular banco</button></form><pre id="result" role="status"></pre>
<script nonce="${csrf}">document.querySelector('#seed').addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget,button=form.querySelector('button'),result=document.querySelector('#result');const uri=form.elements.uri.value,password=form.elements.password.value;form.reset();button.disabled=true;result.textContent='População em andamento…';try{const response=await fetch('/internal/local-seed',{method:'POST',headers:{'content-type':'application/json','x-seed-token':'${csrf}'},body:JSON.stringify({uri,password})});const data=await response.json();result.textContent=response.ok?JSON.stringify(data,null,2):data.message||'Não foi possível popular o banco.'}catch{result.textContent='Falha na chamada local. Nenhum segredo foi salvo.'}finally{button.disabled=false}});</script></html>`;

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}

async function bodyOf(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 8192) throw Error('Entrada excede o limite');
  }
  return JSON.parse(raw);
}

const server = http.createServer(async (req, res) => {
  if (!['127.0.0.1', '::ffff:127.0.0.1', '::1'].includes(req.socket.remoteAddress)) return send(res, 403, { message: 'Acesso local obrigatório' });
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${csrf}'; style-src 'unsafe-inline'; connect-src 'self'; form-action 'self'` });
    return res.end(page);
  }
  if (req.method !== 'POST' || req.url !== '/internal/local-seed') return send(res, 404, { message: 'Rota inexistente' });
  if (req.headers.origin !== `http://${host}:${port}` || req.headers['x-seed-token'] !== csrf) return send(res, 403, { message: 'Chamada não autorizada' });
  if (busy) return send(res, 409, { message: 'População já em andamento' });
  busy = true;
  try {
    const { uri, password } = await bodyOf(req);
    if (typeof uri !== 'string' || uri.length > 4000 || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72)
      return send(res, 400, { message: 'URI ou senha de teste inválida' });
    let parsed;
    try { parsed = new URL(uri); } catch { return send(res, 400, { message: 'URI inválida' }); }
    if (parsed.protocol !== 'mongodb+srv:' || !parsed.hostname.endsWith('.mongodb.net') ||
        !['', 'advogadoja'].includes(decodeURIComponent(parsed.pathname.slice(1))))
      return send(res, 400, { message: 'Informe a URI Atlas do banco advogadoja' });
    const env = { ...process.env, APP_ENV: 'homologation', NODE_ENV: 'development',
      SEED_TARGET_DB_NAME: 'advogadoja', MONGODB_URI: uri, HOMOLOGATION_TEST_PASSWORD: password };
    const { stdout } = await run(process.execPath, [seedScript, 'seed'], {
      cwd: path.dirname(__dirname), env, timeout: 120000, maxBuffer: 1024 * 1024,
    });
    send(res, 200, JSON.parse(stdout));
    server.close();
  } catch {
    send(res, 503, { message: 'População interrompida. O seed pode ser repetido sem duplicar registros próprios.' });
  } finally { busy = false; }
});

server.listen(port, host, () => console.log(`Abra http://${host}:${port}/ no navegador para popular o banco atual.`));
