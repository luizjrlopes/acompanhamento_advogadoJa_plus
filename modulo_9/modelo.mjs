export const clone=x=>JSON.parse(JSON.stringify(x));
export const statuses=['pendente','decidido','implementado','validado','bloqueado'];
const statusNames={pendente:'A definir',decidido:'Planejado',implementado:'Em revisão',validado:'Concluído',bloqueado:'Bloqueado'};
export const moduleNames={map:'Mapa de Definições',bank:'Banco de Dados',schedule:'Cronograma',tasks:'Tarefas e Pesquisas',deliveries:'Entregas',plans:'Catálogo de planos',ledger:'Registro de decisões'};
export const storageKey=(k,original)=>k==='map'?'advogadoja.map.p14.v1':k==='bank'?'aj-projeto14-modulo4-v1':({schedule:5,tasks:6,deliveries:7}[k]?'aj-p14-m'+({schedule:5,tasks:6,deliveries:7}[k])+'-'+Array.from(JSON.stringify(original)).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261).toString(16):null);
export function validateLedger(ledger,index,base){
 if(ledger?.version!==1||!Array.isArray(ledger.decisions))throw Error('Registro incompatível');const ids=new Set(),routes=new Set(index.routes.map(r=>r.route)),blocks=new Set(index.blocks.map(b=>b.id)),tables=new Map(base.bank.tabelas.map(t=>[t.id,new Set(t.campos.map(c=>c.nome))]));
 for(const d of ledger.decisions){if(!/^P14-[A-Za-z0-9-]+$/.test(d.id)||ids.has(d.id)||!blocks.has(d.block)||!statuses.includes(d.status)||typeof d.title!=='string'||!d.title.trim()||typeof d.text!=='string'||!d.text.trim())throw Error('Decisão inválida: '+d.id);ids.add(d.id);if(!Array.isArray(d.routes)||d.routes.some(r=>!routes.has(r))||!Array.isArray(d.tables)||d.tables.some(t=>!tables.has(t))||!Array.isArray(d.fields)||d.fields.some(f=>!tables.get(f.table)?.has(f.field)))throw Error('Referência inválida: '+d.id);if(['implementado','validado'].includes(d.status)&&!d.evidence?.trim())throw Error('Informe evidência para '+d.id);if(d.plan){const p=base.plans.find(p=>p.id===d.plan.id);if(!p||!Array.isArray(d.plan.features)||d.plan.features.some(f=>typeof f!=='string'||!f.trim())||new Set(d.plan.features).size!==d.plan.features.length||!Number.isInteger(d.plan.priceCents)||d.plan.priceCents<0||!Number.isInteger(d.plan.periodDays)||d.plan.periodDays<1||typeof d.plan.name!=='string'||!d.plan.name.trim())throw Error('Plano inválido: '+d.id);}}
 return ledger;
}
function upsert(arr,obj){const i=arr.findIndex(x=>x.id===obj.id);if(i===-1)arr.push(obj);else arr[i]={...arr[i],...obj};}
export function impact(d,index){const selected=index.routes.filter(r=>d.routes.includes(r.route));const rs=selected.length?selected:index.routes.filter(r=>r.blocks.includes(d.block));return {routes:rs,tables:[...new Set(d.tables.concat(d.fields.map(f=>f.table)))],variables:index.variables.filter(v=>v.blocks.includes(d.block)||rs.some(r=>r.blocks.some(b=>v.blocks.includes(b))))};}
export function project(base,ledger,index){validateLedger(ledger,index,base);const out=clone(base);out.ledger=clone(ledger);
 const ids=new Set(ledger.decisions.map(d=>d.id));
 for(const p of Object.values(out.map.pages)){for(const m of p.map.modules.filter(m=>m.id==='conclusao_p14'))m.definitions=m.definitions.filter(d=>!ids.has(d.id));p.map.modules=p.map.modules.filter(m=>m.id!=='conclusao_p14'||m.definitions.length);}
 for(const b of Object.values(out.bank.telas))if(b.observacao)b.observacao=b.observacao.split('\n').filter(line=>!Array.from(ids).some(id=>line.startsWith('['+id+']'))).join('\n');
 out.deliveries.items=out.deliveries.items.filter(d=>!ids.has(d.id));
 // Pending is a task only. Approved decisions update cross-references, never physical schema/code.
 for(const d of ledger.decisions){const st=statusNames[d.status],refs=impact(d,index),evidence=d.evidence||'',done=d.status==='validado';
  upsert(out.tasks.items,{id:d.id,title:d.title,phase:index.blocks.find(b=>b.id===d.block).name,description:d.text,status:st,notes:evidence,pending:done?[]:[d.status==='implementado'?'Validar implementação':d.text]});
  upsert(out.schedule.tasks,{id:d.id,title:d.title,phase:index.blocks.find(b=>b.id===d.block).name,start:'',end:'',progress:done?100:d.status==='implementado'?75:d.status==='decidido'?25:0,status:st,dependencies:[],evidence,taskRef:d.id,description:d.text});
  if(['pendente','bloqueado'].includes(d.status))continue;
  for(const id of new Set(refs.routes.map(r=>r.id))){const m=out.map.pages[id];if(!m)throw Error('Tela ausente no mapa: '+id);let mod=m.map.modules.find(x=>x.id==='conclusao_p14');if(!mod){mod={id:'conclusao_p14',name:'Decisões de conclusão',status:'review',definitions:[]};m.map.modules.push(mod);}upsert(mod.definitions,{id:d.id,title:d.title,text:`${d.text}\nSituação: ${st}\nRotas: ${refs.routes.filter(r=>r.id===id).map(r=>r.route).join(', ')}\n${evidence?'Evidência: '+evidence:''}`});mod.status=mod.definitions.every(x=>x.text.includes('Situação: Concluído'))?'defined':'review';
   const b=out.bank.telas[id];if(b&&refs.tables.length){b.tabelaRefs=[...new Set((b.tabelaRefs||[]).concat(refs.tables))];const tag=`[${d.id}]`;const line=`${tag} ${d.text}${d.fields.length?' Campos: '+d.fields.map(f=>f.table+'.'+f.field).join(', '):''}`;b.observacao=(b.observacao||'').split('\n').filter(x=>!x.startsWith(tag)).concat(line).join('\n');}
  }
  if(d.plan){const p=out.plans.find(p=>p.id===d.plan.id);Object.assign(p,{name:d.plan.name,features:clone(d.plan.features),priceCents:d.plan.priceCents,periodDays:d.plan.periodDays});}
  if(['implementado','validado'].includes(d.status))upsert(out.deliveries.items,{id:d.id,title:d.title,version:'14',date:d.date||'',status:done?'Concluído':'Disponível para revisão',description:d.text,url:'../index.html#completion/blocks',taskId:d.id,homologation:done?'Homologada':'Não homologada',acceptanceDate:done?d.date||'':'',notes:evidence});
 }
 return out;
}
