'use strict';
let backendOperations = [];
let backendError = '';
let testOutbox = [];
async function loadBackendOperations() {
  if (!adminKey) return;
  try {
    backendOperations = await call('/admin/backend/operations');
    backendError = '';
  } catch (error) {
    backendOperations = [];
    backendError = error.message;
  }
  if (page === 'Análises Backend') render();
}
function backendOperationCard(operation) {
  const detail = Object.entries(operation.data || {}).filter(([key]) => key !== 'adminDecision')
    .map(([key, value]) => `<p><b>${E(key)}:</b> ${E(Array.isArray(value) ? value.join(', ') : value)}</p>`).join('');
  return `<div class="card"><div class="row spread"><h3>${E(operation.type.toUpperCase())} · ${E(operation.user?.name || 'Conta ausente')}</h3>${pill(operation.status)}</div>
    <small>${E(operation.id)} · ${E(operation.submittedAt)} · ${E(operation.user?.email || '')}</small>${detail}
    <div class="row"><button class="primary" onclick="decideBackend('${E(operation.id)}','approve')">Aprovar</button>
    <button onclick="decideBackend('${E(operation.id)}','reject')">Rejeitar</button></div></div>`;
}
function backendPage() {
  return title('Análises Backend', 'Pendências reais do MongoDB. As decisões são executadas e auditadas pelo Backend.') +
    `<div class="bar"><button onclick="loadBackendOperations()">Atualizar pendências</button></div>` +
    (backendError ? `<div class="card">${E(backendError)}</div>` :
      backendOperations.map(backendOperationCard).join('') || '<div class="card">Nenhuma pendência real encontrada.</div>');
}
async function loadTestOutbox() {
  if (!adminKey) return;
  try { testOutbox = await call('/admin/outbox'); backendError = ''; }
  catch (error) { testOutbox = []; backendError = error.message; }
  if (page === 'Caixa de testes') render();
}
function outboxPage() {
  return title('Caixa de testes', 'Mensagens fictícias emitidas pelos adaptadores do Backend. A fila é volátil no Mock.') +
    '<div class="bar"><button onclick="loadTestOutbox()">Atualizar mensagens</button></div>' +
    (backendError ? `<div class="card">${E(backendError)}</div>` : testOutbox.map(message =>
      `<div class="card"><b>${E(message.purpose)}</b> · ${E(message.email || message.phone || '')}<br><small>${E(message.createdAt)}</small>` +
      (safeTestLink(message.link) ? `<p><a href="${E(message.link)}" target="_blank" rel="noopener noreferrer">Abrir link de teste</a></p>` : '') +
      (message.code ? `<p>Código fictício: ${E(message.code)}</p>` : '') + '</div>').join('') || '<div class="card">Nenhuma mensagem disponível.</div>');
}
function safeTestLink(raw) {
  try { const url = new URL(raw); return url.origin === new URL(window.MOCK_FRONTEND_ORIGIN).origin && ['https:', 'http:'].includes(url.protocol); }
  catch { return false; }
}
function decideBackend(id, decision) {
  const fields = field('actor', 'Identificação do operador') +
    (decision === 'reject' ? '<label>Motivo da rejeição<textarea name="reason" required minlength="3" maxlength="500"></textarea></label>' : '');
  modal((decision === 'approve' ? 'Aprovar' : 'Rejeitar') + ' análise real', fields,
    async data => {
      await call('/admin/backend/operations/' + id + '/decision', { decision, actor: data.actor, reason: data.reason });
      await loadBackendOperations();
    });
}
pages['Análises Backend'] = backendPage;
pages['Caixa de testes'] = outboxPage;
const originalGo = go;
go = function (target) { originalGo(target); if (target === 'Análises Backend') void loadBackendOperations(); if (target === 'Caixa de testes') void loadTestOutbox(); };
