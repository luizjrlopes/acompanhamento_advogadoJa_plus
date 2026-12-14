import test from 'node:test';
import assert from 'node:assert/strict';
import {internalDestination,loginDestination,routes,validResourceId,uniqueQueryValue} from '../src/app/lib/navigation.ts';
import {readdirSync,existsSync} from 'node:fs';
import {join,relative,sep} from 'node:path';
test('inventário corresponde às páginas reais',()=>{
 const root='src/app';const actual=[];
 function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())walk(p);else if(e.name==='page.tsx'){assert.ok(existsSync(join(dir,'main.tsx')));actual.push('/'+relative(root,dir).split(sep).join('/'));}}}
 walk(root);assert.deepEqual([...routes].sort(),actual.sort());
});
test('destinos conhecidos e parâmetros válidos',()=>{for(const p of ['/cliente','/conta/perfil','/estudante/curso?id=C1','/advogado/atendimentos/detalhe?id=S1','/cadastro/documento-legal?tipo=termos','/planos/contratar?plano=estudante'])assert.equal(internalDestination(p),p);});
test('destinos inválidos não são navegados',()=>{for(const p of ['https://example.test','//example.test','/\\example.test','/ausente','/cliente/../advogado','/cliente?next=abc','/estudante/curso','/estudante/curso?id=','/estudante/curso?id=a&id=b','/estudante/curso?id=%2F','/planos/contratar?plano=outro','/cadastro/documento-legal?tipo=outro','/cliente#x'])assert.equal(internalDestination(p),null,p);});
test('login limitado às áreas existentes',()=>{assert.equal(loginDestination('/advogado'),'/advogado');assert.equal(loginDestination('/conta/perfil'),null);assert.equal(loginDestination('/cliente?id=x'),null);assert.equal(validResourceId(''),false);assert.equal(validResourceId('S1'),true);});

test('parâmetros duplicados em acesso direto são rejeitados',()=>{assert.equal(uniqueQueryValue(new URLSearchParams('id=A&id=B'),'id'),null);assert.equal(uniqueQueryValue(new URLSearchParams('id=A'),'id'),'A');assert.equal(uniqueQueryValue(new URLSearchParams(''),'id'),null);});
