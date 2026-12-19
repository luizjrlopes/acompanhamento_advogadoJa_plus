'use client';
import {useCallback,useMemo,useState} from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import MainContainer from '@/app/components/layouts/MainContainer';
import LocationMap from '@/app/components/LocationMap';
import {legalAreas} from '@/app/lib/legalAreas';
import {clientOnboarding} from '@/app/auth/onboarding';
import RemoteStatus from '@/app/components/RemoteStatus';
import {commercialGateway} from '@/app/auth/comercial';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {Card,Select,Button,Secondary} from '@/app/styles/forms';

const initial={radius:10,areas:[] as string[],type:'Todos',online:false};
const Intro=styled.div`display:grid;gap:8px;h2{font-size:24px;line-height:1.2}p{color:var(--muted);font-size:14px;line-height:1.5}`;
const Filters=styled(Card)`gap:14px;border-radius:14px;box-shadow:0 4px 12px #0f172a09;h3{font-size:16px;line-height:1.3}p{color:var(--muted);font-size:12px;line-height:1.45}`;
const FieldGroup=styled.div`display:grid;gap:7px;min-width:0;>span{font-size:12px;font-weight:800}`;
const Pills=styled.div`display:flex;flex-wrap:wrap;gap:7px;`;
const Pill=styled.button`min-height:34px;padding:7px 10px;border:1px solid #dbe3ee;border-radius:999px;background:#f8fafc;color:#172033;font-size:11px;font-weight:800;&[aria-pressed='true']{border-color:#a9c6ee;background:#e7f0ff;color:#10233f}`;
const AreaPick=styled.div`display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;${Select}{min-height:40px;border-radius:10px;font-size:12px}`;
const AddArea=styled(Secondary)`min-height:40px;padding:8px 11px;border-color:#a9c6ee;border-radius:10px;background:#e7f0ff;font-size:11px;font-weight:900;`;
const Chips=styled.div`display:flex;flex-wrap:wrap;gap:6px;`;
const Chip=styled.button`min-height:29px;padding:5px 8px;border:1px solid #dbe3ee;border-radius:999px;background:#f1f5f9;color:#172033;font-size:11px;font-weight:800;`;
const Radius=styled(Select)`min-height:40px;border-radius:10px;font-size:12px;`;
const Online=styled.label`display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;input{accent-color:var(--navy)}`;
const Actions=styled.div`display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;button{min-height:40px;padding:8px 12px;font-size:12px;font-weight:800}@media(max-width:420px){grid-template-columns:1fr}`;
const ResultsTitle=styled.div`display:flex;align-items:start;justify-content:space-between;gap:12px;h2{font-size:18px}p{margin-top:5px;color:var(--muted);font-size:12px}`;
const Count=styled.span`display:grid;place-items:center;min-width:30px;height:30px;padding:0 7px;border-radius:999px;background:#e7f0ff;font-size:12px;font-weight:800;`;
const MapArea=styled.div`display:grid;gap:8px;--map-height:340px;>small{color:var(--muted);font-size:11px}@media(max-width:600px){--map-height:260px}`;
const Applied=styled.div`display:flex;flex-wrap:wrap;gap:7px;span{padding:6px 9px;border:1px solid #dbe3ee;border-radius:999px;background:#fff;font-size:11px;font-weight:700}`;
const Profile=styled(Card)`display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:14px 16px;h3{font-size:15px}p{color:var(--muted);font-size:12px;line-height:1.5}a{text-decoration:none;font-size:13px;font-weight:800}button{min-height:34px;padding:6px 9px;font-size:11px}@media(max-width:600px){grid-template-columns:auto minmax(0,1fr);button,a{grid-column:2}}`;
const Avatar=styled.span`display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#dbeafe;color:#1e3a8a;font-size:13px;font-weight:800;`;
const ProfileInfo=styled.div`display:grid;gap:4px;min-width:0;`;
const Status=styled.strong<{$online:boolean}>`color:${p=>p.$online?'#15703d':'#64748b'};font-size:10px;`;
const ProfileActions=styled.div`display:flex;align-items:center;gap:12px;@media(max-width:600px){grid-column:2}`;

export default function Main(){
  const [draft,setDraft]=useState(initial);
  const [filter,setFilter]=useState(initial);
  const [area,setArea]=useState('');
  const [selected,setSelected]=useState<string>();
  const location=useRemoteData(useCallback(()=>clientOnboarding(),[]));
  const remote=useRemoteData(useCallback(()=>commercialGateway().professionals(filter),[filter]));
  const professionals=useMemo(()=>remote.data?.slice().sort((a,b)=>a.distanceKm-b.distanceKm),[remote.data]);
  const markers=useMemo(()=>remote.data?.filter(p=>p.mapPoint).map(p=>({id:p.id,label:p.name+(p.mapPoint!.simulated?' (simulado)':''),lat:p.mapPoint!.lat,lon:p.mapPoint!.lon,simulated:p.mapPoint!.simulated}))||[],[remote.data]);
  const selectMarker=useCallback((id:string)=>setSelected(id),[]);
  return <MainContainer title="Início" variant="dashboard">
    <Intro><h2>Encontre um profissional</h2><p>Veja profissionais próximos no raio padrão ou refine o resultado pelos filtros.</p></Intro>
    <Filters>
      <div><h3>Filtrar profissionais</h3><p>O Início já mostra todos os profissionais dentro do raio padrão. Use os filtros apenas quando quiser refinar.</p></div>
      <FieldGroup><span>Tipo de atendimento</span><Pills role="group" aria-label="Tipo de atendimento">{['Todos','Contato prioritário','Consultoria'].map(type=><Pill key={type} type="button" aria-pressed={draft.type===type} onClick={()=>setDraft({...draft,type})}>{type}</Pill>)}</Pills></FieldGroup>
      <FieldGroup><span>Áreas</span><AreaPick><Select aria-label="Escolher área para adicionar" value={area} onChange={event=>setArea(event.target.value)}><option value="">Todas as áreas</option>{legalAreas.filter(item=>!draft.areas.includes(item)).map(item=><option key={item}>{item}</option>)}</Select><AddArea type="button" disabled={!area} onClick={()=>{setDraft({...draft,areas:[...draft.areas,area]});setArea('')}}>Adicionar</AddArea></AreaPick><Chips>{draft.areas.length?draft.areas.map(item=><Chip key={item} type="button" aria-label={'Remover '+item} onClick={()=>setDraft({...draft,areas:draft.areas.filter(value=>value!==item)})}>{item} ×</Chip>):<Chip type="button" disabled>Todas as áreas</Chip>}</Chips></FieldGroup>
      <FieldGroup><span>Raio</span><Radius aria-label="Raio" value={draft.radius} onChange={event=>setDraft({...draft,radius:Number(event.target.value)})}>{[5,10,20].map(value=><option value={value} key={value}>{value} km</option>)}</Radius></FieldGroup>
      <Online><input type="checkbox" checked={draft.online} onChange={event=>setDraft({...draft,online:event.target.checked})}/>Somente online</Online>
      <Actions><Button type="button" onClick={()=>setFilter({...draft})}>Aplicar filtro</Button><Secondary type="button" onClick={()=>{setDraft(initial);setFilter(initial);setArea('')}}>Limpar filtros</Secondary></Actions>
    </Filters>
    <ResultsTitle><div><h2>Profissionais próximos</h2><p>Mapa e lista usam sempre o mesmo recorte.</p></div><Count aria-label={professionals?`${professionals.length} profissionais`:undefined}>{professionals?.length??'–'}</Count></ResultsTitle>
    <MapArea><LocationMap point={location.data?.location} markers={markers} selectedId={selected} onSelect={selectMarker} radiusKm={filter.radius}/></MapArea>
    <Applied aria-label="Filtros aplicados"><span>Raio: {filter.radius} km</span><span>{filter.type==='Todos'?'Todos os atendimentos':filter.type}</span>{filter.areas.map(item=><span key={item}>{item}</span>)}{filter.online&&<span>Somente online</span>}</Applied>
    <RemoteStatus {...remote}/>
    {professionals?.map(person=><Profile key={person.id} aria-current={selected===person.id?'true':undefined}><Avatar aria-hidden="true">{person.name.split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()}</Avatar><ProfileInfo><h3>{person.name}</h3><p>OAB {person.oab} · {person.areas.join(' · ')} · {person.distanceKm.toFixed(1)} km</p><Status $online={person.online}>{person.online?'ONLINE':'OFFLINE'}</Status></ProfileInfo><ProfileActions><Button type="button" onClick={()=>setSelected(person.id)}>Mostrar no mapa</Button><Link href={'/cliente/profissional?id='+encodeURIComponent(person.id)}>Ver perfil ›</Link></ProfileActions></Profile>)}
    {professionals?.length===0&&<Card>Nenhum profissional encontrado. {filter.radius<20?'Experimente ampliar o raio.':'Revise os filtros.'}</Card>}
  </MainContainer>;
}
