const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root=path.resolve(__dirname,'..');
const output=path.resolve(process.argv[2] || path.join(root,'.publicacao-estatica'));
if(fs.existsSync(output)) throw Error('Diretório de publicação já existe: '+output);
const files=new Set(['index.html','estilo.css','aplicacoes/index.html','aplicacoes/enderecos.js','aplicacoes/enderecos.json','governanca/index.html','governanca/README.md','governanca/docs/CICLO_DE_ALTERACAO.md','governanca/docs/CRITERIOS_DE_CONSISTENCIA.md']);
const families=['controle/','central_padroes_visuais/','central_definicoes_visuais/','central_de_padroes_aplicacoes/','central_execucao/','prototipo/'];
const types=new Set(['.html','.css','.js','.json','.svg','.png','.jpg','.jpeg','.webp','.woff','.woff2']);
const tracked=execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
for(const f of tracked){
 if(families.some(prefix=>f.startsWith(prefix)) && types.has(path.posix.extname(f).toLowerCase()) && !/(^|\/)(testes?|docs|evidencias|node_modules|scripts?|__pycache__)(\/|$)/i.test(f) && !/(^|\/)(VALIDACAO[^/]*|[^/]*\.schema)\.json$/i.test(f))files.add(f);
}
fs.mkdirSync(output,{recursive:true});
for(const rel of files){if(!tracked.includes(rel))throw Error('Arquivo esperado não versionado: '+rel);const source=path.join(root,...rel.split('/'));const stat=fs.lstatSync(source);if(!stat.isFile()||stat.isSymbolicLink())throw Error('Arquivo inválido: '+rel);const target=path.join(output,...rel.split('/'));fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(source,target);}
console.log('Publicados '+files.size+' arquivos estáticos selecionados.');
