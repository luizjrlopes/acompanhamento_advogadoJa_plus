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
    const users=state.users.map(u=>{
      const subscription=state.subscriptions.find(x=>x.user===u.id&&x.status==='ativo');
      return {...u,plan:subscription?plans[subscription.plan]:undefined,until:subscription?.until,online:!!u.availability?.online,area:u.areas?.[0]||'',oab:u.oabValidated?'validada':'pendente',academic:u.academicValidated?'validada':'pendente'};
    });
    const offices=state.offices.map(o=>({...o,owner:o.members?.find(m=>m.role==='Proprietário')?.id,members:(o.members||[]).map(m=>m.id)}));
    const ops=state.operations.map(o=>({...o,service:o.type==='payment'?'stripe':o.type==='invite'?'office':o.type,kind:labels[o.type]||o.type,at:new Date(o.createdAt).toISOString()}));
    return {version:state.version,clock:settings.clock||new Date().toISOString(),seq:settings.seq||0,users,offices,ops,requests:state.requests,notifications:state.notifications,history:state.history,courses:state.courses,subscriptions:state.subscriptions,mail:[],progress:[],modes:{...Object.fromEntries(Object.keys(labels).map(k=>[k,'manual'])),...settings.modes}};
  };
});
