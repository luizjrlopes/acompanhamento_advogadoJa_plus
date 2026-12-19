const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const journeys = require(path.join(root, 'data/dados/jornadas.json'));
const { accounts, build } = require('../nextjs/backend/scripts/homologacao-fixtures.cjs');
const routeLines = fs.readFileSync(path.join(__dirname, 'AJ01_TELAS_ESTADOS.csv'), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).slice(1);
const routes = new Map(routeLines.filter(Boolean).map(line => { const parts = line.split(';'); return [`${parts[0]}:${parts[1]}`, parts[4]]; }));
const frontend = 'https://advogadoja-plus-frontend.netlify.app';
const profile = {
  J01: ['entrada de cadastro inexistente', 'janela anônima', 'User novo; confirmação por e-mail simulado; nenhum aceite legal de onboarding'],
  J02: ['cliente-inicial', 'janela normal', 'User.passwordHash atualizado; sessões anteriores revogadas'],
  J03: ['cliente-pendente', 'janela normal', 'UserConsent Cliente e User.clientOnboarding.completedAt após aceite separado'],
  J04: ['cliente-inicial ou cliente-historico', 'janela normal', 'Conferir a entidade indicada pelo caminho; não presumir escrita em cenário de consulta'],
  J05: ['advogado-pendente', 'janela anônima', 'Operation oab pendente; UserConsent Advogado e lawyerOnboarding.completedAt'],
  J06: ['advogado-pendente ou advogado-rejeitado', 'janela anônima + Mock administrativo', 'Operation oab e User.oabValidated conforme decisão real'],
  J07: ['advogado-online ou advogado-offline', 'janela anônima', 'Verificar Subscription, Request, disponibilidade e demais entidades conforme caminho'],
  J08: ['escritorio-proprietario + escritorio-membro', 'duas sessões independentes', 'Office.members e Operation invite conforme ação'],
  J09: ['escritorio-proprietario', 'janela anônima', 'Office, Request e Operation conforme ação'],
  J10: ['escritorio-proprietario', 'janela anônima', 'Operation ai-query e Subscription.aiQueryIds quando a busca for confirmada'],
  J11: ['estudante-pendente ou estudante-ativo', 'janela separada', 'Operation academic, Subscription estudante e Operation course-progress conforme ação'],
  H01: ['cliente-inicial + advogado-online', 'janela normal + janela anônima + Mock administrativo', 'Request muda de pendente para aceita/recusada; contatos só após aceite'],
};
const mock = {
  J01: 'E-mail de confirmação pelo adaptador simulado; ação administrativa real apenas quando prevista.',
  J02: 'E-mail de recuperação pelo adaptador simulado.',
  J05: 'Aprovar ou rejeitar OAB em Análises Backend; consultar novamente na interface do advogado.',
  J06: 'Aprovar/rejeitar OAB em Análises Backend; registrar operador e motivo da rejeição.',
  J07: 'Provedores externos simulados conforme o caminho; ações do advogado ocorrem na própria interface.',
  J08: 'Convite simulado pelo adaptador de e-mail; vínculo alterado somente pelo Backend.',
  J10: 'Pesquisa jurídica simulada, sem consulta externa real.',
  J11: 'Análise acadêmica em Análises Backend; cursos simulados quando contratados.',
  H01: 'Mock apenas para administração e integrações; cliente e advogado agem nas respectivas sessões.',
};
const generated = journeys.flatMap(journey => journey.paths.map(pathItem => ({
  journey: journey.id, journeyTitle: journey.title, path: pathItem.id, title: pathItem.title,
  description: pathItem.description || '', status: pathItem.status || 'referência',
  precondition: pathItem.initial?.condition || journey.initial?.condition || journey.initial?.reference || 'Consultar contexto da primeira tela',
  account: profile[journey.id][0], window: profile[journey.id][1], database: profile[journey.id][2],
  mock: mock[journey.id] || 'Aplicar apenas o adaptador contratado pelo caminho; nenhuma ação externa real.',
  expected: pathItem.exit?.condition || journey.exit?.condition || journey.exit?.reference || 'Conferir o último estado da referência',
  steps: pathItem.steps.map(step => ({ id: step.id, reference: `${step.pageRef}:${step.stateRef}`, title: step.title,
    url: step.route || routes.get(`${step.pageRef}:${step.stateRef}`) || '',
    routeSource: step.route ? 'canônica' : 'candidata AJ01', bridge: step.bridge === true })),
})));
const safe = value => String(value ?? '').replaceAll('|', '\\|').replace(/\r?\n/g, ' ');
const lines = ['# Roteiros de homologação — derivado dos contratos canônicos', '',
  '> Gerado de `data/dados/jornadas.json` e `aplicacoes/docs/AJ01_TELAS_ESTADOS.csv` por `node aplicacoes/docs/gerar_homologacao.cjs`. URLs AJ01 são candidatas; não equivalem a cobertura implementada. Resultados observados estão em branco porque testes foram suspensos pelo usuário.', '',
  'Aplicação: '+frontend+' · Mock administrativo: https://advogadoja-mock-homologacao.onrender.com/painel', '',
  'A senha das contas é definida exclusivamente em `HOMOLOGATION_TEST_PASSWORD` fora do repositório. Os logins usam `aj-hom-<slug>@example.test`. Use sessões separadas para Cliente, Advogado e operador. O seed nunca cria uma conta para o cenário de cadastro inexistente.', '',
  'Restauração: `npm run seed:reset:jornada -- --jornada=<ID> --confirm=<HOMOLOGATION_DB_NAME>`. A restauração só reverte registros próprios do seed; operações criadas pela aplicação exigem conciliação individual e não são apagadas automaticamente.', ''];
for (const item of generated) {
  lines.push(`## ${item.journey} · ${item.journeyTitle} · ${item.title}`, '',
    `ID do caminho: \`${item.path}\` · Situação na fonte: ${item.status}.`, '',
    `Pré-condição: ${item.precondition}`, '', `Conta: ${item.account}. Janela: ${item.window}.`, '',
    `Resultado esperado: ${item.expected}`, '', `MongoDB: ${item.database}.`, '', `Mock: ${item.mock}`, '',
    `Descrição oficial: ${item.description}`, '',
    '| Passo | Ação/tela da referência | Tela:estado | URL inicial ou destino | Origem da rota | Resultado observado |',
    '| --- | --- | --- | --- | --- | --- |');
  for (const step of item.steps) lines.push(`| ${safe(step.id)} | ${safe(step.title)}${step.bridge ? ' (ponte de sessão)' : ''} | ${safe(step.reference)} | ${step.url ? `[Abrir](${frontend + step.url})` : 'não mapeada'} | ${safe(step.routeSource)} | não executado |`);
  lines.push('', `Restauração: \`seed:reset:jornada -- --jornada=${item.journey} --confirm=<HOMOLOGATION_DB_NAME>\`; verificar antes se há operações criadas durante o ensaio.`, '',
    'Divergência/evidência: preencher na Central de Homologação e exportar o registro local.', '');
}
fs.writeFileSync(path.join(__dirname, 'ROTEIROS_HOMOLOGACAO.md'), lines.join('\n'));
const fixtureManifest = build(undefined);
fs.writeFileSync(path.join(__dirname, 'MANIFESTO_SEED_HOMOLOGACAO.json'), JSON.stringify({ version: 'v1', source: 'aplicacoes/nextjs/backend/scripts/homologacao-fixtures.cjs',
  records: Object.entries(fixtureManifest).flatMap(([kind, rows]) => rows.map(row => ({ kind, slug: row.slug, id: row.doc._id, journeys: row.journeys }))) }, null, 2) + '\n');
const payload = JSON.stringify(generated).replaceAll('<', '\\u003c');
const accountPayload = JSON.stringify(accounts.map(({ slug, name, roles, state, journeys }) => ({ slug, name, roles, state, journeys }))).replaceAll('<', '\\u003c');
const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Central de Homologação · AdvogadoJá Plus</title><style>
body{font:15px system-ui,sans-serif;margin:0;background:#f1f4f8;color:#172a43}header{background:#10233f;color:white;padding:20px}main{max-width:1150px;margin:auto;padding:20px}input,textarea,button{font:inherit;padding:9px;border:1px solid #bac5d3;border-radius:6px}input{width:min(100%,500px)}button{cursor:pointer;background:white;color:#10233f}a{color:#174d9d}.card{background:white;border:1px solid #d6deea;border-radius:10px;padding:18px;margin:14px 0}small{color:#536176}details{margin:8px 0}summary{cursor:pointer;font-weight:600}table{border-collapse:collapse;width:100%}td,th{padding:8px;border-bottom:1px solid #e0e5ee;text-align:left}textarea{width:100%;min-height:100px;box-sizing:border-box}nav{display:flex;gap:10px;flex-wrap:wrap}@media(max-width:700px){table{display:block;overflow:auto}main{padding:10px}}
</style><header><h1>Central de Homologação</h1><p>Roteiros derivados das jornadas oficiais · resultados ainda não executados</p></header><main><nav><a href="${frontend}">Frontend</a><a href="https://advogadoja-mock-homologacao.onrender.com/painel">Mock administrativo</a><a href="./ROTEIROS_HOMOLOGACAO.md">Roteiros completos</a><a href="./AJ01_TELAS_ESTADOS.csv">Matriz 130 telas / 332 estados</a></nav><div class="card"><label>Buscar jornada, caminho, conta ou tela<br><input id="busca" placeholder="Ex.: H01, OAB, advogado-online"></label><p><button id="exportar">Exportar checklist e divergências</button> <small>O checklist fica somente neste navegador. Nenhuma senha é armazenada.</small></p></div><section id="contas"></section><section id="roteiros"></section></main><script>
const journeys=${payload},accounts=${accountPayload};const escapeHTML=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','"':'&quot;'}[c]));const key='aj-homologacao-checklist-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}function persist(){localStorage.setItem(key,JSON.stringify(saved))}function render(){const q=document.querySelector('#busca').value.toLowerCase();document.querySelector('#contas').innerHTML='<div class="card"><h2>Contas fictícias</h2>'+accounts.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).map(x=>'<p><b>'+escapeHTML(x.slug)+'</b> · '+escapeHTML(x.name)+' · '+escapeHTML(x.roles.join(', '))+' · '+escapeHTML(x.state)+'<br><small>Login: aj-hom-'+escapeHTML(x.slug)+'@example.test · '+escapeHTML(x.journeys.join(', '))+'</small></p>').join('')+'</div>';document.querySelector('#roteiros').innerHTML=journeys.filter(x=>JSON.stringify(x).toLowerCase().includes(q)).map(x=>'<div class="card"><h2>'+escapeHTML(x.journey)+' · '+escapeHTML(x.title)+'</h2><p>'+escapeHTML(x.description)+'</p><p><b>Conta:</b> '+escapeHTML(x.account)+' · '+escapeHTML(x.window)+'</p><p><b>Pré-condição:</b> '+escapeHTML(x.precondition)+'</p><p><b>Esperado:</b> '+escapeHTML(x.expected)+'</p><p><b>MongoDB:</b> '+escapeHTML(x.database)+'</p><p><b>Mock:</b> '+escapeHTML(x.mock)+'</p><details><summary>'+x.steps.length+' passos · telas e estados</summary><table><tr><th>Feito</th><th>Passo</th><th>Referência</th><th>URL</th></tr>'+x.steps.map(s=>'<tr><td><input type="checkbox" data-check="'+escapeHTML(x.journey+':'+x.path+':'+s.id)+'" '+(saved[x.journey+':'+x.path+':'+s.id]?'checked':'')+'></td><td>'+escapeHTML(s.title)+'</td><td>'+escapeHTML(s.reference)+'</td><td>'+(s.url?'<a href="'+escapeHTML('${frontend}'+s.url)+'" target="_blank" rel="noopener">Abrir</a>':'não mapeada')+'</td></tr>').join('')+'</table></details><label>Divergências e evidências<br><textarea data-note="'+escapeHTML(x.journey+':'+x.path)+'">'+escapeHTML(saved['note:'+x.journey+':'+x.path]||'')+'</textarea></label></div>').join('')||'<div class="card">Nenhum caminho encontrado.</div>'}document.querySelector('#busca').oninput=render;document.addEventListener('change',e=>{if(e.target.dataset.check){saved[e.target.dataset.check]=e.target.checked;persist()}if(e.target.dataset.note){saved['note:'+e.target.dataset.note]=e.target.value;persist()}});document.querySelector('#exportar').onclick=()=>{const blob=new Blob([JSON.stringify(saved,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='registro-homologacao.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};render();
</script></html>`;
fs.writeFileSync(path.join(__dirname, 'CENTRAL_HOMOLOGACAO.html'), html);
console.log(`Gerados ${generated.length} caminhos e ${generated.reduce((sum, item) => sum + item.steps.length, 0)} passos.`);
