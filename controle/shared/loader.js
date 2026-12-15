/* Interfaces em controle/ e fontes em data/. */
window.AJLoader=(()=>{
 const root = new URL('../', document.currentScript.src);
 const reads = new Map();
 let pending;

 function offline() {
   if (window.AJ_OFFLINE_GZIP || window.AJ_OFFLINE) return Promise.resolve();
   return pending ??= new Promise((resolve, reject) => {
     const script = document.createElement('script');
     script.src = new URL('shared/offline.js', root);
     script.onload = resolve;
     script.onerror = () => {
       pending = undefined;
       script.remove();
       reject(Error('Cópia offline ausente. Execute gerar_offline.py.'));
     };
     document.head.append(script);
   });
 }

 async function unpack(encoded, path) {
   if (typeof DecompressionStream !== 'function') {
     throw Error('Use um navegador atualizado com suporte a gzip para abrir o Controle offline.');
   }
   try {
     const binary = atob(encoded);
     const bytes = new Uint8Array(binary.length);
     for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
     const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
     return await new Response(stream).text();
   } catch (error) {
     throw Error('Falha ao descompactar ' + path + '. Execute gerar_offline.py.', {cause: error});
   }
 }

 async function read(path) {
   if (location.protocol !== 'file:') {
     const response = await fetch(new URL(path.startsWith("@root/") ? "../"+path.slice(6) : path.endsWith(".json") ? "../data/controle/"+path : path, root));
     if (!response.ok) throw Error(path + ' · ' + response.status);
     return response.text();
   }

   await offline();
   const entries = window.AJ_OFFLINE_GZIP || window.AJ_OFFLINE;
   if (!entries || !Object.hasOwn(entries, path)) throw Error('Arquivo ausente: ' + path);
   return window.AJ_OFFLINE_GZIP ? unpack(entries[path], path) : entries[path];
 }

 // Uma leitura por caminho enquanto os módulos abrem em paralelo.
 // O visualizador mantém as jornadas já interpretadas.
 function get(path) {
   if (!reads.has(path)) {
     reads.set(path, read(path).finally(() => reads.delete(path)));
   }
   return reads.get(path);
 }
 const safe=s=>s.replace(/<\/script/gi,'<\\/script');const jdata=v=>JSON.stringify(v).replace(/</g,'\\u003c');
 // O mesmo catálogo serve o índice e os módulos avulsos.
 const readRoot = path => get('@root/' + path);
 let catalogPromise, routesPromise;
 function script(code) {
   const tag = document.createElement('script');
   tag.textContent = code;
   document.head.append(tag);
   tag.remove();
 }
 function catalog() {
   return catalogPromise ??= (async () => {
     const [source, engine, css] = await Promise.all(
       ['catalogo.js','motor_tela.js','tela.css'].map(f => readRoot('shared/renderer/' + f))
     );
     script(source);
     script(engine);
     const {contract} = await AJCatalog(readRoot);
     await ScreenRenderer.readContract(contract);
     return {contract, engine, css};
   })().catch(e => {catalogPromise = null; throw e});
 }
 function routes() {
   return routesPromise ??= readRoot('data/dados/jornadas.json').then(JSON.parse)
     .catch(e => {routesPromise = null; throw e});
 }
 async function hydrate(key, data) {
   if (key === 'componentes' || key === 'blocos') {
     const {contract, css} = await catalog();
     const {layouts, components} = contract;
     if (key === 'componentes') Object.assign(data['component-data'], {layouts, components, css});
     else {
       const study = data['embedded-study'];
       Object.assign(study, contract);
       study.study.journeys = await routes();
     }
   }
   if (key === 'questionario') data['embedded-data'].journeys = await routes();
   if (key === 'index') {
     await catalog();
     const files = data['index-data'];
     const index = files.__catalog.index;
     const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
     files['jornadas.html'] = files.__intro + (await routes()).map(j =>
       '<details><summary>'+escape(j.id+' · '+j.title)+'</summary><p>'+escape(j.scope)+'</p>'+
       j.paths.map(p => '<h3>'+escape(p.title)+'</h3><p>'+escape(p.description||'')+'</p><ol>'+
         p.steps.map(s => {
           const entry = index[s.pageRef].find(x => x.state === s.stateRef);
           return '<li><a href="'+entry.path+'">'+escape(s.title)+'</a> · '+escape(entry.name)+'</li>';
         }).join('')+'</ol>').join('')+'</details>').join('');
   }
   return data;
 }
 // As prévias exportadas usam apenas a tela selecionada e seus componentes.
 function preview(model, id, state, context = {}) {
   const contract = ScreenRenderer.pageContract(model.contract, id);
   const config = jdata({contract, id, state, context});
   return '<!doctype html><html lang="pt-BR" class="preview-document"><head><meta charset="utf-8">'+
     '<meta name="viewport" content="width=device-width,initial-scale=1"><style>'+model.css+'</style>'+
     '<script type="application/json" id="config">'+config+'</script><script>'+safe(model.engine)+'</script>'+
     '</head><body><script>('+mount.toString()+')()</script></body></html>';
 }
 function mount() {
   const {contract,id,state,context} = JSON.parse(document.getElementById('config').textContent);
   const page = contract.pages[id];
   const scenario = page.states.find(x => x.id === state);
   function navigate(pageRef, stateRef) {
     if (window !== parent) parent.postMessage({type:'aj-review-navigate',pageRef,stateRef}, '*');
   }
   ScreenRenderer.renderScreen(null, contract, page, state, {
     document, interactive:true, context:{...context,...scenario.sourceContext},
     data:{...page.data.values,...scenario.previewValues},
     local:{...page.data.local,menuOpen:/menu aberto/i.test(scenario.name)},
     onNavigate:navigate,
     onIntent:(_, intent) => {
       if (intent.kind === 'navigate') navigate(intent.pageRef, intent.stateRef);
       if (intent.kind === 'logout') navigate('exit_confirm');
     }
   });
 }
 async function source(m){let f=m.folder+'/',[html,css,js,data,sharedCSS,tree,embedded]=await Promise.all([get(f+'index.html'),get(f+'style.css'),get(f+'app.js'),get(f+'data.json'),get('shared/module.css'),get('shared/tree-adapter.js'),get('shared/embedded.css')]);const hydrated=await hydrate(m.key,JSON.parse(data));
   if (m.key==='componentes'||m.key==='blocos') js=(await catalog()).engine+'\n;\n'+js;
   return {html,css,js,data:hydrated,sharedCSS,tree,embedded}}
 function compose(m,x){let h=x.html.replace(/<link[^>]*data-aj-shared[^>]*>/i,()=>'<style>'+x.sharedCSS+'</style>').replace(/<link[^>]*data-aj-style[^>]*>/i,()=>'<style>'+x.css+'</style>');h=h.replace(/(<script\b[^>]*id="([^"]+)"[^>]*data-aj-json[^>]*>)(<\/script>)/gi,(_,a,id,b)=>a+jdata(x.data[id])+b);h=h.replace(/<script[^>]*data-aj-module[^>]*><\/script>/i,()=>'<script>'+safe(x.tree+'\n;\n'+x.js)+'</script>');h=h.replace('</head>','<style>'+x.embedded+'</style></head>');if(['blocos','questionario'].includes(m.key))h=h.replace(/<body([^>]*)>/i,(_,a)=>'<body'+a+'><script>document.body.classList.add("aj-central-actions")</script>');return h}
 async function modules(){let ms=JSON.parse(await get('data.json'));return Promise.all(ms.map(async m=>({...m,html:compose(m,await source(m))})))}
 return {get,source,modules,catalog,routes,preview};
})();