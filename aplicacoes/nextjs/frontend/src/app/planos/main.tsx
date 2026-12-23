'use client';

import {useCallback,useContext,useState} from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import {plans,money,canSeePlan} from '@/app/lib/plans';
import Context from '@/app/store/Context';
import {commercialGateway} from '@/app/auth/comercial';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {extendedCommercial} from '@/app/auth/comercial/extended';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import ConfirmAction from '@/app/components/ConfirmAction';
import {Card,Secondary,Notice} from '@/app/styles/forms';
import {PageTabs} from '@/app/styles/post-home';

const PlanGrid=styled.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:16px;align-items:stretch;min-width:0;`;
const PlanCard=styled(Card)`align-content:start;gap:16px;h2{font-size:19px;line-height:1.3}strong{font-size:22px;line-height:1.2}small{color:var(--muted);font-size:12px}a{justify-self:start;font-size:14px;font-weight:700;text-decoration:none}a:hover{text-decoration:underline}`;
const PlanBenefits=styled.ul`display:grid;gap:10px;margin:0;padding:16px 0 0;border-top:1px solid var(--border);list-style:none;li{display:grid;grid-template-columns:18px minmax(0,1fr);gap:8px;font-size:14px;line-height:1.45}li::before{content:'✓';color:#16834a;font-weight:800}`;
const DetailCard=styled(Card)`gap:10px;h2{font-size:18px}p,small{font-size:14px;line-height:1.5}small{color:var(--muted)}`;
const DetailList=styled.div`display:grid;gap:12px;`;

export default function Main(){
  const {user}=useContext(Context);
  const [tab,setTab]=useState<'Disponíveis'|'Meus planos'|'Histórico'>('Disponíveis');
  return <MainContainer postHome title="Planos" variant="list">
    <PageTabs role="group" aria-label="Seções de planos">{(['Disponíveis','Meus planos','Histórico'] as const).map(t=><Secondary key={t} type="button" aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</Secondary>)}</PageTabs>
    {tab==='Disponíveis'?<PlanGrid>{plans.filter(p=>canSeePlan(p.id,user?.roles??[])).map(p=><PlanCard key={p.id}><div><h2>{p.name}</h2><strong>{p.price?money(p.price)+'/mês':'Gratuito'}</strong></div><PlanBenefits>{p.benefits.map(b=><li key={b}>{b}</li>)}</PlanBenefits>{p.futureAI&&<small>IA jurídica simulada em desenvolvimento e homologação</small>}{p.id==='estudante'&&<Link href="/estudante/dados-academicos">Dados acadêmicos ›</Link>}{p.price>0&&<Link href={'/planos/contratar?plano='+p.id}>Conhecer plano ›</Link>}</PlanCard>)}</PlanGrid>:<Subscriptions history={tab==='Histórico'}/>
    }
  </MainContainer>;
}

function Subscriptions({history}:{history:boolean}){
  const action=useAsyncAction();
  const remote=useRemoteData(useCallback(()=>commercialGateway().subscriptions(),[]));
  const visible=remote.data?.filter(s=>history||s.status==='ativo'||s.status==='pendente');
  return <DetailList><RemoteStatus {...remote}/>{visible?.map(s=><DetailCard key={s.id}><h2>{plans.find(p=>p.id===s.plan)?.name}</h2><p>{s.status}</p>{s.amountCents!==undefined&&<p>Valor: {money(s.amountCents/100)} · {s.method==='pix'?'Pix':'Cartão'}</p>}{s.until&&<p>Vigência: {new Date(s.until).toLocaleDateString('pt-BR')}</p>}{!history&&s.status==='ativo'&&(s.renew===false?<p>Renovação cancelada. Acesso mantido até o fim da vigência.</p>:<ConfirmAction label="Cancelar renovação" question="Confirma o cancelamento da renovação? O acesso segue até o fim da vigência." disabled={action.busy} onConfirm={()=>void action.run(async()=>{await extendedCommercial.cancelRenewal(s.id);remote.reload();})}/>)}</DetailCard>)}{history&&<PaymentHistory/>}{action.error&&<Notice>{action.error}</Notice>}{visible?.length===0&&<DetailCard><p>Nenhuma assinatura.</p></DetailCard>}</DetailList>;
}

function PaymentHistory(){
  const payments=useRemoteData(useCallback(()=>commercialGateway().payments(),[]));
  return <DetailList><h2>Operações de pagamento</h2><RemoteStatus {...payments}/>{payments.data?.map(p=><DetailCard key={p.id}><strong>{plans.find(x=>x.id===p.plan)?.name}</strong><p>{money(p.amountCents/100)} · {p.method==='pix'?'Pix':'Cartão'} · {p.status}</p><small>{new Date(p.createdAt).toLocaleString('pt-BR')}</small></DetailCard>)}{payments.data?.length===0&&<DetailCard><p>Nenhuma operação de pagamento.</p></DetailCard>}</DetailList>;
}
