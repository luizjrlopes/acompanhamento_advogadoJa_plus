/* Organização de apresentação. Não altera perfis, namespaces nem rotas canônicas. */
window.AJJourneys = (() => {
  const areas = {auth:'AUTH · Autenticação',client:'Cliente',lawyer:'Advogado',student:'Estudante',office:'Escritório',admin:'Administrador'};
  const stages = {auth:['Inicialização e boas-vindas','Autenticação e recuperação','Cadastro'], other:['Onboarding','Home','Pós-Home']};
  const keys = Object.keys(areas);
  function paths(id, classification={}) {
    const ns=classification.namespace||[], profile=classification.profileRef;
    if (ns[0]==='initialization') return [['auth',stages.auth[0]]];
    if (ns[0]==='auth') return [['auth',ns.includes('registration')?stages.auth[2]:stages.auth[1]]];
    if (id==='office_create') return [['office','Onboarding'],['lawyer','Onboarding']];
    if (ns.includes('office') || id.startsWith('office_') && id!=='office_intent') return [['office',id==='office_home'?'Home':'Pós-Home']];
    if (ns[0]==='education'||id.startsWith('student_')) return [['student',id==='student_home'?'Home':'Pós-Home']];
    if (['admin','administrator'].includes(ns[0])||['admin','administrator'].includes(profile)) return [['admin','Pós-Home']];
    if (ns[0]==='lawyer'||profile==='lawyer') return [['lawyer',ns.includes('onboarding')?'Onboarding':id==='lawyer_home'?'Home':'Pós-Home']];
    if (profile==='common') return [['client','Pós-Home'],['lawyer','Pós-Home']];
    return [['client',ns.includes('onboarding')?'Onboarding':id==='client_home'?'Home':'Pós-Home']];
  }
  function stageList(area){return area==='auth'?stages.auth:area==='admin'?['Pós-Home']:stages.other;}
  function order(area,stage){return keys.indexOf(area)*10+stageList(area).indexOf(stage);}
  return {areas,keys,paths,stageList,order};
})();
