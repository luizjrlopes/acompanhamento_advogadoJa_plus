/* Fonte canônica: index.html, style.css, app.js e data.json de cada pasta. */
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
     const response = await fetch(new URL(path, root));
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
 async function source(m){let f=m.folder+'/',[html,css,js,data,sharedCSS,tree,embedded]=await Promise.all([get(f+'index.html'),get(f+'style.css'),get(f+'app.js'),get(f+'data.json'),get('shared/module.css'),get('shared/tree-adapter.js'),get('shared/embedded.css')]);return {html,css,js,data:JSON.parse(data),sharedCSS,tree,embedded}}
 function compose(m,x){let h=x.html.replace(/<link[^>]*data-aj-shared[^>]*>/i,()=>'<style>'+x.sharedCSS+'</style>').replace(/<link[^>]*data-aj-style[^>]*>/i,()=>'<style>'+x.css+'</style>');h=h.replace(/(<script\b[^>]*id="([^"]+)"[^>]*data-aj-json[^>]*>)(<\/script>)/gi,(_,a,id,b)=>a+jdata(x.data[id])+b);h=h.replace(/<script[^>]*data-aj-module[^>]*><\/script>/i,()=>'<script>'+safe(x.tree+'\n;\n'+x.js)+'</script>');h=h.replace('</head>','<style>'+x.embedded+'</style></head>');if(['blocos','questionario'].includes(m.key))h=h.replace(/<body([^>]*)>/i,(_,a)=>'<body'+a+'><script>document.body.classList.add("aj-central-actions")</script>');return h}
 async function modules(){let ms=JSON.parse(await get('data.json'));return Promise.all(ms.map(async m=>({...m,html:compose(m,await source(m))})))}
 return {get,source,modules};
})();