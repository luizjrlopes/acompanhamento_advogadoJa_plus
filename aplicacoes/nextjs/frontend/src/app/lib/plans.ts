import type {PlanId} from '../auth/comercial';
export const plans:ReadonlyArray<{id:PlanId;name:string;price:number;benefits:string[];futureAI?:boolean}>=[
{id:'cliente-essencial',name:'Cliente Essencial',price:0,benefits:['Busca de profissionais','Solicitações e histórico','Contatos liberados','Avaliação e suporte']},
{id:'advogado-essencial',name:'Advogado Essencial',price:29.90,benefits:['Perfil profissional','Disponibilidade e agenda','Solicitações e atendimentos']},
{id:'advogado-plus',name:'Advogado Plus',price:99.90,benefits:['Benefícios do Advogado Essencial'],futureAI:true},
{id:'sociedade',name:'Ouro/Sociedade',price:139.90,benefits:['Benefícios do Advogado Essencial','Escritório, equipe e distribuição']},
{id:'sociedade-plus',name:'Sociedade Plus',price:199.90,benefits:['Benefícios do Ouro/Sociedade'],futureAI:true},
{id:'estudante',name:'Estudante',price:19.90,benefits:['Catálogo de cursos no aplicativo','Acesso aos cursos na The Members','Vídeos, materiais e progresso na The Members','Acesso educacional conforme elegibilidade']}];
export const money=(v:number)=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const canSeePlan=(id:PlanId,roles:readonly string[])=>id==='estudante'?roles.includes('Cliente')||roles.includes('Advogado'):id==='cliente-essencial'?roles.includes('Cliente'):roles.includes('Advogado');
