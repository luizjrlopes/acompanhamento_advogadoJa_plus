const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root=path.resolve(__dirname,'..');
const output=path.resolve(process.argv[2] || path.join(root,'.publicacao-estatica'));
if(fs.existsSync(output)) throw Error('Diretório de publicação já existe: '+output);
const files=new Set(['index.html','estilo.css','aplicacoes/index.html','aplicacoes/enderecos.js','aplicacoes/enderecos.json','governanca/index.html','governanca/README.md','governanca/docs/CICLO_DE_ALTERACAO.md','governanca/docs/CRITERIOS_DE_CONSISTENCIA.md','central_execucao/README.md','central_execucao/EXECUTAR.md']);
const families=['controle/','central_padroes_visuais/','central_definicoes_visuais/','central_de_padroes_aplicacoes/','central_execucao/','prototipo/','data/telas/','data/componentes/','data/dados/','data/assets/','data/controle/','data/central_padroes_visuais/','data/central_definicoes_visuais/','data/central_execucao/','shared/renderer/'];
const types=new Set(['.html','.css','.js','.json','.svg','.png','.jpg','.jpeg','.webp','.woff','.woff2']);
// Uma pasta transferida sem .git usa a lista explícita revisada da V2.
const tracked = fs.existsSync(path.join(root,'.git'))
  ? execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean)
  : JSON.parse(fs.readFileSync(path.join(__dirname,'arquivos-v2.json'),'utf8'));
for (const name of tracked) {
  if (name.includes('\\') || name.includes(':') || name.split('/').includes('..') || path.isAbsolute(name))
    throw Error('Caminho inválido na lista de publicação');
}
for(const f of tracked){
 if(/^central_execucao\/evidencias\/[A-Za-z0-9_-]+\.md$/.test(f)) files.add(f);
 if(families.some(prefix=>f.startsWith(prefix)) && types.has(path.posix.extname(f).toLowerCase()) && !/(^|\/)(testes?|docs|evidencias|node_modules|scripts?|__pycache__)(\/|$)/i.test(f) && !/(^|\/)(VALIDACAO[^/]*|[^/]*\.schema)\.json$/i.test(f))files.add(f);
}
fs.mkdirSync(output,{recursive:true});
for(const rel of files){if(!tracked.includes(rel))throw Error('Arquivo esperado não versionado: '+rel);const source=path.join(root,...rel.split('/'));const stat=fs.lstatSync(source);if(!stat.isFile()||stat.isSymbolicLink())throw Error('Arquivo inválido: '+rel);const target=path.join(output,...rel.split('/'));fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(source,target);}
const evidence=[...files].filter(f=>/^central_execucao\/evidencias\/[A-Za-z0-9_-]+\.md$/.test(f)).sort();
const listing='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Evidências · Central de Execução</title><link rel="stylesheet" href="../../estilo.css"><main id="landing"><h1>Evidências</h1><p><a href="../index.html">Voltar à Central de Execução</a></p><ul>'+evidence.map(f=>{const name=path.posix.basename(f);return '<li><a href="'+encodeURIComponent(name)+'">'+name+'</a></li>';}).join('')+'</ul></main></html>';
fs.writeFileSync(path.join(output,'central_execucao','evidencias','index.html'),listing);
console.log('Publicados '+files.size+' arquivos estáticos selecionados.');
