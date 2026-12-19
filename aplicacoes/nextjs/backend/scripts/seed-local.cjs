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
<h1>Popular o banco Atlas atual</h1><p>Destino fixo: <strong>advogadoja</strong>. Cole a connection string de Drivers exatamente como configurada no Atlas. A URI e a senha de teste são usadas apenas neste processo local e não são gravadas em arquivo. O seed preserva registros alheios.</p>
<form id="seed"><label>Connection string do MongoDB Atlas<input name="uri" type="password" autocomplete="off" required></label><label>Senha das contas fictícias<input name="password" type="password" autocomplete="new-password" minlength="8" required></label><button>Popular banco</button></form><pre id="result" role="status"></pre>
<script nonce="${csrf}">document.querySelector('#seed').addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget,button=form.querySelector('button'),result=document.querySelector('#result');const uri=form.elements.uri.value,password=form.elements.password.value;button.disabled=true;result.textContent='População em andamento…';try{const response=await fetch('/internal/local-seed',{method:'POST',headers:{'content-type':'application/json','x-seed-token':'${csrf}'},body:JSON.stringify({uri,password})});const data=await response.json();if(response.ok){form.reset();result.textContent=JSON.stringify(data,null,2)}else result.textContent=[data.code,data.message,data.diagnostic].filter(Boolean).join(' — ')||'Não foi possível popular o banco.'}catch{result.textContent='Falha na chamada local. Nenhum segredo foi salvo.'}finally{button.disabled=false}});</script></html>`;

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}

function connectionStringFromInput(value) {
  const uri = value.trim();
  const parts = /^(mongodb\+srv:\/\/)([^:@/?#]+):(.*)@([^@]+)$/s.exec(uri);
  if (!parts) return uri;
  let password = parts[3];
  try { password = decodeURIComponent(password); } catch { /* senha recebida literalmente */ }
  return `${parts[1]}${parts[2]}:${encodeURIComponent(password)}@${parts[4]}`;
}

async function bodyOf(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 8192) throw Error('Entrada excede o limite');
  }
  return JSON.parse(raw);
}

function failure(error, secrets = {}) {
  const details = String(error?.stderr || error?.message || '');
  const safe = [secrets.uri, secrets.password].filter(Boolean).reduce((value, secret) => value.replaceAll(secret, '[redigido]'), details)
    .replace(/mongodb(?:\+srv)?:\/\/[^\s'"`]+/gi, '[URI redigida]')
    .replace(/(?:password|senha)\s*[:=]\s*\S+/gi, 'senha=[redigida]')
    .trim().slice(0, 240);
  if (/authentication failed|bad auth|auth failed|user is not allowed/i.test(details))
    return { code: 'atlas_auth', message: 'O Atlas recusou a autenticação ou a permissão desse usuário.' };
  if (/not authorized|unauthorized|insufficient privileges|requires authentication/i.test(details))
    return { code: 'atlas_permission', message: 'O usuário não tem permissão suficiente no banco advogadoja.' };
  if (/MongoParseError|URI malformed|Invalid connection string|Invalid scheme/i.test(details))
    return { code: 'atlas_uri', message: 'O driver MongoDB recusou a connection string.', diagnostic: safe };
  if (/UNABLE_TO_VERIFY_LEAF_SIGNATURE|unable to get local issuer certificate|CERT_HAS_EXPIRED/i.test(details))
    return { code: 'atlas_tls', message: 'O Node não conseguiu validar a cadeia TLS do Atlas com os certificados locais.' };
  if (/ENOTFOUND|querySrv|DNS/i.test(details))
    return { code: 'atlas_dns', message: 'Não foi possível localizar o cluster Atlas pela URI.' };
  if (/IP access|IP address|whitelist|Server selection timed out|Could not connect|ReplicaSetNoPrimary|ETIMEDOUT/i.test(details))
    return { code: 'atlas_connect', message: 'O driver MongoDB não completou a conexão com o cluster.', diagnostic: safe };
  if (/não existe ou não contém coleções/i.test(details))
    return { code: 'database_missing', message: 'O banco advogadoja não foi encontrado com coleções nesse cluster.' };
  if (/ID reservado|identificador fictício já ocupado|E11000/i.test(details))
    return { code: 'seed_conflict', message: 'Há um conflito com um registro existente; nenhum dado alheio foi substituído.' };
  if (/validation failed|ValidationError/i.test(details))
    return { code: 'seed_validation', message: 'Um registro fictício não passou na validação do modelo.', diagnostic: safe };
  if (/banco da URI|MONGODB_URI inválida/i.test(details))
    return { code: 'wrong_database', message: 'A URI não identifica o banco advogadoja esperado.' };
  return { code: 'seed_error', message: 'O seed foi interrompido. Os registros próprios já inseridos podem ser preservados para uma repetição idempotente.', diagnostic: safe || 'Sem detalhe técnico disponível.' };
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
  let uri, password;
  try {
    ({ uri, password } = await bodyOf(req));
    if (typeof uri !== 'string' || uri.length > 4000 || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72)
      return send(res, 400, { message: 'URI ou senha de teste inválida' });
    const env = { ...process.env, APP_ENV: 'homologation', NODE_ENV: 'development',
      NODE_OPTIONS: [process.env.NODE_OPTIONS, '--use-system-ca'].filter(Boolean).join(' '),
      SEED_TARGET_DB_NAME: 'advogadoja', MONGODB_URI: connectionStringFromInput(uri), HOMOLOGATION_TEST_PASSWORD: password };
    const { stdout } = await run(process.execPath, [seedScript, 'seed'], {
      cwd: path.dirname(__dirname), env, timeout: 120000, maxBuffer: 1024 * 1024,
    });
    send(res, 200, JSON.parse(stdout));
    server.close();
  } catch (error) {
    const result = failure(error, { uri, password });
    console.error(`Seed local interrompido: ${result.code}`);
    send(res, 503, result);
  } finally { busy = false; }
});

server.listen(port, host, () => console.log(`Abra http://${host}:${port}/ no navegador para popular o banco atual.`));
