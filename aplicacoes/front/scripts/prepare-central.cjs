const fs=require('node:fs'),path=require('node:path');
const front=path.resolve(__dirname,'..'),root=path.resolve(front,'../..'),target=path.join(front,'public/projeto_14'),generated=path.join(front,'src/app/services/_mock');
fs.rmSync(target,{recursive:true,force:true});
// No catálogo publicado, a Central e os seeds já existem ao lado do Front.
// Mantém o modo dev/standalone anterior quando não há basePath de publicação.
if(!process.env.NEXT_PUBLIC_AJ_FRONT_BASE){
 fs.mkdirSync(target,{recursive:true});
 for(const name of ['index.html','estilo.css','motor.js','configuracao.js','jornadas.js','dados',...Array.from({length:10},(_,i)=>'modulo_'+(i+1))])fs.cpSync(path.join(root,name),path.join(target,name),{recursive:true});
 fs.writeFileSync(path.join(target,'configuracao.js'),"window.AJ_CENTRAL_CONFIG={front:'/app/',mock:'aplicacoes/mock/index.html'};\n");
 const dest=path.join(target,'aplicacoes');fs.mkdirSync(dest,{recursive:true});fs.copyFileSync(path.join(root,'aplicacoes/estilo.css'),path.join(dest,'estilo.css'));
 fs.cpSync(path.join(root,'aplicacoes/mock'),path.join(dest,'mock'),{recursive:true,filter:src=>!/(?:teste[^/]*\.mjs|\.md)$/.test(src)});
 for(const [name,from,to] of [['index.html','../front/app/','/app/'],['motor.mjs','../front/redefinir-senha/','/redefinir-senha/']]){const file=path.join(dest,'mock',name);fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(from,to));}
}
fs.mkdirSync(generated,{recursive:true});for(const name of ['runtime.mjs','area-cliente.mjs','domains.mjs','errors.mjs','runtime.d.mts'])fs.copyFileSync(path.join(root,'aplicacoes/mock',name),path.join(generated,name));
console.log('Mock local preparado; fontes Next não copiadas para public.');
