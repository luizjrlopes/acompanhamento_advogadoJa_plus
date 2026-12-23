'use client';
import {useCallback,useState} from 'react';
import Link from 'next/link';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import ConfirmAction from '@/app/components/ConfirmAction';
import {aiService,type AiEntry} from '@/app/auth/comercial/ai';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Form,Field,Input,Select,Button,Secondary,Notice,Row} from '@/app/styles/forms';
import {PageTabs} from '@/app/styles/post-home';
import {legalAreas} from '@/app/lib/legalAreas';

export default function Main(){
 const status=useRemoteData(useCallback(()=>aiService.status(),[]));
 const history=useRemoteData(useCallback(()=>aiService.history(),[]));
 const [query,setQuery]=useState(''),[tribunal,setTribunal]=useState(''),[area,setArea]=useState('');
 const [current,setCurrent]=useState<AiEntry|null>(null);
 const action=useAsyncAction();
 const [tab,setTab]=useState<'pesquisa'|'historico'|'salvos'>('pesquisa');
 async function search(){const result=await aiService.search(query.trim(),tribunal,area,crypto.randomUUID());setCurrent(result);status.reload();history.reload();}
 async function toggleSaved(entry:AiEntry){const next=await aiService.save(entry.id,!entry.saved);if(current?.id===next.id)setCurrent(next);history.reload();}
 return <MainContainer postHome title="IA Jurídica" variant="list"><Card><strong>Ambiente simulado</strong><p>Os julgados abaixo são fictícios e não constituem jurisprudência. Evite dados pessoais ou sigilosos na pesquisa.</p><RemoteStatus {...status}/>{status.data&&<><p>Créditos disponíveis: {status.data.remaining} de {status.data.limit} · saldo {status.data.pool==='escritorio'?'compartilhado do escritório':'individual'}</p><p>Próxima reposição prevista: {new Date(status.data.nextResetAt).toLocaleDateString('pt-BR')}</p>{status.data.remaining===0&&<Link href="/planos">Ver planos</Link>}</>}</Card><PageTabs role="group" aria-label="Seções da IA Jurídica">{(['pesquisa','historico','salvos'] as const).map(x=><Secondary key={x} aria-pressed={tab===x} onClick={()=>setTab(x)}>{x==='pesquisa'?'Pesquisa':x==='historico'?'Histórico':'Salvos'}</Secondary>)}</PageTabs>{tab==='pesquisa'&&<><Card><Form onSubmit={e=>{e.preventDefault();void action.run(search);}}><Field>Termos da pesquisa<Input required minLength={3} maxLength={600} value={query} onChange={e=>setQuery(e.target.value)}/></Field><Field>Tribunal (filtro opcional)<Input maxLength={80} value={tribunal} onChange={e=>setTribunal(e.target.value)}/></Field><Field>Área (filtro opcional)<Select value={area} onChange={e=>setArea(e.target.value)}><option value="">Todas</option>{legalAreas.map(a=><option key={a}>{a}</option>)}</Select></Field><Button disabled={action.busy||!query.trim()||status.data?.remaining===0}>Pesquisar</Button></Form>{action.error&&<Notice>{action.error}</Notice>}</Card>{current&&<Entry entry={current} busy={action.busy} onSave={()=>void action.run(()=>toggleSaved(current))} onDelete={()=>void action.run(async()=>{await aiService.remove(current.id);setCurrent(null);history.reload();})}/>}</>}{tab!=='pesquisa'&&<><Card><h2>Privacidade</h2><Field><span><input type="checkbox" checked={status.data?.historyEnabled||false} onChange={e=>void action.run(async()=>{await aiService.setHistory(e.target.checked);status.reload();history.reload();})}/> Guardar histórico de pesquisas</span></Field><p>Resultados salvos permanecem privados. A exclusão não repõe créditos consumidos.</p><ConfirmAction label="Excluir pesquisas" question="Confirma a exclusão do histórico e dos salvos?" disabled={action.busy} onConfirm={()=>void action.run(async()=>{await aiService.remove('all');setCurrent(null);history.reload();})}/></Card><RemoteStatus {...history}/>{history.data?.filter(e=>tab==='historico'||e.saved).map(e=><Entry key={e.id} entry={e} busy={action.busy} onSave={()=>void action.run(()=>toggleSaved(e))} onDelete={()=>void action.run(async()=>{await aiService.remove(e.id);history.reload();})}/>)}{history.data?.length===0&&<p>Nenhuma pesquisa disponível.</p>}</>}</MainContainer>;
}
function Entry({entry,busy,onSave,onDelete}:{entry:AiEntry;busy:boolean;onSave:()=>void;onDelete:()=>void}){
 return <Card><h2>{entry.query||'Pesquisa privada'}</h2><p>{new Date(entry.createdAt).toLocaleString('pt-BR')}</p><strong>Resultados fictícios de demonstração</strong>{entry.results.length===0?<p>Nenhum resultado no cenário simulado. Tente outros termos ou filtros.</p>:entry.results.map(r=><section key={r.id}><h3>{r.title}</h3><p>{r.court} · {r.reference}</p><p>{r.summary}</p><p>Fonte oficial indisponível neste cenário fictício.</p></section>)}<Row><Secondary disabled={busy} onClick={onSave}>{entry.saved?'Remover dos salvos':'Salvar'}</Secondary><ConfirmAction label="Excluir" question="Excluir esta pesquisa?" disabled={busy} onConfirm={onDelete}/></Row></Card>;
}
