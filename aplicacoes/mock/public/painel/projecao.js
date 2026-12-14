(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.projetarEstadoMock = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const labels={email:'E-mail e identidade',oab:'Validação OAB',academic:'Validação acadêmica',maps:'Mapas / GPS',stripe:'Stripe',courses:'The Members',ai:'IA jurídica',office:'Escritórios',request:'Solicitações',notify:'Notificações / FCM',support:'Suporte',deletion:'Exclusão de conta',db:'Persistência'};
  const plans={'advogado-essencial':'Advogado Essencial','advogado-plus':'Advogado Plus','sociedade':'Ouro/Sociedade','sociedade-plus':'Sociedade Plus','estudante':'Estudante'};
  return function projetar(state) {
    for(const key of ['users','offices','operations','requests','subscriptions','notifications','courses','history']) if(!Array.isArray(state[key])) throw Error('Resposta administrativa inválida: '+key);
    const settings=state.migrationSettings||{};
    // IDs are used in the original panel's inline navigation handlers.
    const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]+$/.test(id);
    for(const key of ['users','offices','operations','requests','subscriptions','notifications','courses','history']) if(state[key].some(x=>!validId(x.id))) throw Error('Identificador inválido em '+key);
    for(const o of state.operations) if(!validId(o.user))throw Error('Referência de usuário inválida');
    for(const r of state.requests) if(!validId(r.client)||!validId(r.lawyer))throw Error('Referência de solicitação inválida');
    for(const o of state.offices) if((o.members||[]).some(m=>!validId(m.id)))throw Error('Referência de escritório inválida');
    const users=state.users.map(u=>{
      const subscription=state.subscriptions.find(x=>x.user===u.id&&x.status==='ativo'&&x.plan!=='estudante');
      const academicSubscription=state.subscriptions.find(x=>x.user===u.id&&x.status==='ativo'&&x.plan==='estudante');
      return {...u,plan:subscription?plans[subscription.plan]:undefined,until:subscription?.until,studentUntil:academicSubscription?.until,online:!!u.availability?.online,area:u.areas?.[0]||'',oab:u.oabValidated?'validada':'pendente',academic:u.academicValidated?'validada':'pendente'};
    });
    const offices=state.offices.map(o=>({...o,owner:o.members?.find(m=>m.role==='Proprietário')?.id,members:(o.members||[]).map(m=>m.id)}));
    const ops=state.operations.map(o=>({...o,data:{...o.data,...(o.type==='payment'?{plan:plans[o.data?.plan]||o.data?.plan}:{} )},service:o.type==='payment'?'stripe':o.type==='invite'?'office':o.type==='recovery'?'email':o.type,kind:o.type==='recovery'?'Recuperação de senha':labels[o.type==='payment'?'stripe':o.type==='invite'?'office':o.type]||o.type,origin:'API do Mock',at:new Date(o.createdAt).toISOString()}));
    // Requests are domain entities, not duplicate persisted operations.
    const requests=state.requests.map(r=>({...r,released:Array.isArray(r.released)?r.released:[],status:r.status==='pendente'&&Date.parse(r.deadline)<=Date.now()?'expirada':r.status}));
    for(const r of requests)if(!ops.some(o=>o.service==='request'&&o.data.request===r.id))ops.push({id:'request-'+r.id,user:r.lawyer,service:'request',kind:'Solicitação de atendimento',origin:'API do Mock',status:r.status,at:'',data:{request:r.id,client:r.client}});
    const notifications=state.notifications.map(n=>({...n,text:n.text||[n.title,n.message].filter(Boolean).join(' · '),at:n.at||n.createdAt}));
    return {version:state.version,clock:new Date().toISOString(),seq:settings.seq||0,users,offices,ops,requests,notifications,history:state.history,courses:state.courses,subscriptions:state.subscriptions,mail:[],progress:[],modes:{...Object.fromEntries(Object.keys(labels).map(k=>[k,'manual'])),...settings.modes}};
  };
});
