'use client';

import {useCallback,useEffect,useState} from 'react';
import styled from 'styled-components';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import {accountGateway,type Day} from '@/app/auth/conta';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Input,Button,Secondary,Notice} from '@/app/styles/forms';
import {PageActions,TimeFields} from '@/app/styles/post-home';

const labels=['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado','Domingo'];
const AgendaCard=styled(Card)`gap:0;`;
const AgendaHeader=styled.div`display:flex;align-items:start;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:18px;h2{font-size:20px;line-height:1.3}p{color:var(--muted);font-size:13px;line-height:1.5}`;
const DayRow=styled.div`display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,300px);align-items:center;gap:18px;padding:15px 0;border-top:1px solid var(--border);min-width:0;label{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;cursor:pointer;min-width:0}input[type=checkbox]{width:18px;height:18px;accent-color:var(--navy);flex:none}@media(max-width:540px){grid-template-columns:minmax(0,1fr);gap:10px}`;
const Footer=styled.div`display:grid;gap:12px;padding-top:18px;border-top:1px solid var(--border);`;

export default function Main(){
  const remote=useRemoteData(useCallback(()=>accountGateway().agenda(),[]));
  const [days,setDays]=useState<Day[]>();
  const action=useAsyncAction();
  useEffect(()=>{if(remote.data?.length===7)setDays(remote.data);},[remote.data]);
  const dirty=JSON.stringify(days)!==JSON.stringify(remote.data);
  const invalid=days?.some(d=>d.active&&(!d.start||!d.end||d.start>=d.end));
  function change(index:number,patch:Partial<Day>){setDays(old=>old?.map((d,i)=>i===index?{...d,...patch}:d));}
  return <MainContainer postHome title="Agenda" variant="list">
    <RemoteStatus {...remote}/>
    {days&&<AgendaCard>
      <AgendaHeader><div><h2>Horários habituais</h2><p>{days.filter(d=>d.active).length} dias ativos</p></div><Secondary type="button" onClick={()=>setDays(old=>old?.map((d,i)=>i<5?{...old[0]}:d))}>Copiar segunda para seg–sex</Secondary></AgendaHeader>
      {days.map((day,i)=><DayRow key={labels[i]}><label><input type="checkbox" checked={day.active} onChange={e=>change(i,{active:e.target.checked})}/>{labels[i]}</label><TimeFields><Input aria-label={'Início '+labels[i]} type="time" disabled={!day.active} value={day.start} onChange={e=>change(i,{start:e.target.value})}/><Input aria-label={'Fim '+labels[i]} type="time" disabled={!day.active} value={day.end} onChange={e=>change(i,{end:e.target.value})}/></TimeFields></DayRow>)}
      <Footer>{invalid&&<Notice>O horário final deve ser posterior ao inicial.</Notice>}<PageActions><Button type="button" disabled={!dirty||invalid||action.busy} onClick={()=>void action.run(async()=>remote.setData(await accountGateway().saveAgenda(days)))}>Salvar agenda</Button></PageActions>{action.error&&<Notice>{action.error}</Notice>}</Footer>
    </AgendaCard>}
  </MainContainer>;
}
