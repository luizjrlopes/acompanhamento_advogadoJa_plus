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
const MAX_RADIUS=4178;
const formatRadius=(value:number)=>value.toLocaleString('pt-BR');
const formatDistance=(value:number)=>value.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const radiusFromSlider=(position:number)=>position<=500?Math.round(position/25):Math.round(20+(position-500)*(MAX_RADIUS-20)/500);
const sliderFromRadius=(radius:number)=>radius<=20?radius*25:Math.round(500+(radius-20)*500/(MAX_RADIUS-20));
const Intro=styled.div`padding:4px 0 8px;h2{font-size:clamp(20px,3vw,24px);line-height:1.25}`;
const Filters=styled(Card)`gap:18px;border-radius:14px;box-shadow:0 4px 12px #0f172a09;h3{font-size:16px;line-height:1.3}`;
const FieldGroup=styled.div`display:grid;gap:7px;min-width:0;>span{font-size:12px;font-weight:800}`;
const Pills=styled.div`display:flex;flex-wrap:wrap;gap:7px;`;
const Pill=styled.button`min-height:34px;padding:7px 10px;border:1px solid #dbe3ee;border-radius:999px;background:#f8fafc;color:#172033;font-size:11px;font-weight:800;&[aria-pressed='true']{border-color:#a9c6ee;background:#e7f0ff;color:#10233f}`;
const AreaPick=styled.div`display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;${Select}{min-height:40px;border-radius:10px;font-size:12px}`;
const AddArea=styled(Secondary)`min-height:40px;padding:8px 11px;border-color:#a9c6ee;border-radius:10px;background:#e7f0ff;font-size:11px;font-weight:900;`;
const Chips=styled.div`display:flex;flex-wrap:wrap;gap:6px;`;
const Chip=styled.button`min-height:29px;padding:5px 8px;border:1px solid #dbe3ee;border-radius:999px;background:#f1f5f9;color:#172033;font-size:11px;font-weight:800;`;
const RadiusControls=styled.div`display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:12px;align-items:center;@media(max-width:420px){grid-template-columns:minmax(0,1fr) 96px;gap:8px}`;
const RadiusTrack=styled.div`display:grid;gap:5px;input{width:100%;height:26px;accent-color:#10233f;cursor:pointer}`;
const RadiusEnds=styled.div`display:flex;justify-content:space-between;color:#64748b;font-size:10px;font-weight:700;`;
const RadiusExact=styled.div`position:relative;input{width:100%;min-width:0;min-height:40px;padding:7px 31px 7px 8px;border:1px solid #cbd5e1;border-radius:9px;color:#10233f;font:inherit;font-size:13px;font-weight:800;text-align:right;appearance:textfield}input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}span{position:absolute;right:9px;top:50%;transform:translateY(-50%);color:#64748b;font-size:11px;font-weight:800;white-space:nowrap;pointer-events:none}`;
const Online=styled.label`display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;input{accent-color:var(--navy)}`;
const Actions=styled.div`display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;button{min-height:40px;padding:8px 12px;font-size:12px;font-weight:800}@media(max-width:420px){grid-template-columns:1fr}`;
const ResultsTitle=styled.div`display:flex;align-items:start;justify-content:space-between;gap:12px;margin-top:12px;h2{font-size:18px}p{margin-top:5px;color:var(--muted);font-size:12px}`;
const Count=styled.span`display:grid;place-items:center;min-width:30px;height:30px;padding:0 7px;border-radius:999px;background:#e7f0ff;font-size:12px;font-weight:800;`;
const MapArea=styled.div`display:grid;gap:8px;--map-height:340px;>small{color:var(--muted);font-size:11px}@media(max-width:600px){--map-height:260px}`;
const Applied=styled.div`display:flex;flex-wrap:wrap;gap:7px;span{padding:6px 9px;border:1px solid #dbe3ee;border-radius:999px;background:#fff;font-size:11px;font-weight:700}`;
const Summary=styled(Card)`display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;gap:10px;padding:10px;border-color:#bfd5f2;background:#f6f9ff;strong{display:block;font-size:12px}p{margin-top:3px;color:#64748b;font-size:11px}`;
const SummaryIcon=styled.span`display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#10233f;color:white;font-size:10px;font-weight:900;`;
const Profile=styled(Card)`display:grid;grid-template-columns:42px minmax(0,1fr) auto 20px;align-items:center;gap:10px;padding:11px;border-radius:12px;box-shadow:0 2px 5px #10233f0a;&[aria-current='true']{border-color:#8db5eb;background:#f7faff}@media(max-width:420px){grid-template-columns:36px minmax(0,1fr) auto 16px;gap:7px;padding:9px}`;
const Avatar=styled.span`display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:#e6efff;color:#10233f;font-size:11px;font-weight:900;@media(max-width:420px){width:34px;height:34px}`;
const ProfileInfo=styled.div`display:grid;gap:4px;min-width:0;button{width:max-content;max-width:100%;padding:0;border:0;background:none;color:#10233f;text-align:left;font-size:13px;font-weight:800;cursor:pointer}button:hover{text-decoration:underline}p{color:#6a7b93;font-size:10px;line-height:1.35;overflow-wrap:anywhere}`;
const Status=styled.strong<{$online:boolean}>`max-width:56px;padding:5px 6px;border-radius:999px;background:${p=>p.$online?'#e8fff1':'#f1f4f8'};color:${p=>p.$online?'#087a3c':'#64748b'};font-size:9px;font-weight:900;text-align:center;`;
const ProfileLink=styled(Link)`color:#10233f;text-decoration:none;font-size:20px;line-height:1;text-align:center;`;

export default function Main(){
  const [draft,setDraft]=useState(initial);
  const [filter,setFilter]=useState(initial);
  const [area,setArea]=useState('');
  const [selected,setSelected]=useState<string>();
  const location=useRemoteData(useCallback(()=>clientOnboarding(),[]));
  const remote=useRemoteData(useCallback(()=>commercialGateway().professionals(filter),[filter]));
  const professionals=useMemo(()=>remote.data?.slice().sort((a,b)=>a.distanceKm-b.distanceKm),[remote.data]);
  const markers=useMemo(()=>remote.data?.filter(p=>p.mapPoint).map(p=>({id:p.id,label:(p.displayName||p.name)+(p.city?` · ${p.city}/${p.uf}`:'')+(p.mapPoint!.simulated?' (simulado)':''),lat:p.mapPoint!.lat,lon:p.mapPoint!.lon,simulated:p.mapPoint!.simulated}))||[],[remote.data]);
  const selectMarker=useCallback((id:string)=>setSelected(id),[]);
  return <MainContainer title="Início" variant="dashboard">
    <Intro><h2>Encontre profissionais perto de você</h2></Intro>
    <Filters>
      <h3>Filtrar profissionais</h3>
      <FieldGroup><span>Tipo de atendimento</span><Pills role="group" aria-label="Tipo de atendimento">{['Todos','Contato prioritário','Consultoria'].map(type=><Pill key={type} type="button" aria-pressed={draft.type===type} onClick={()=>setDraft({...draft,type})}>{type}</Pill>)}</Pills></FieldGroup>
      <FieldGroup><span>Áreas</span><AreaPick><Select aria-label="Escolher área para adicionar" value={area} onChange={event=>setArea(event.target.value)}><option value="">Todas as áreas</option>{legalAreas.filter(item=>!draft.areas.includes(item)).map(item=><option key={item}>{item}</option>)}</Select><AddArea type="button" disabled={!area} onClick={()=>{setDraft({...draft,areas:[...draft.areas,area]});setArea('')}}>Adicionar</AddArea></AreaPick><Chips>{draft.areas.length?draft.areas.map(item=><Chip key={item} type="button" aria-label={'Remover '+item} onClick={()=>setDraft({...draft,areas:draft.areas.filter(value=>value!==item)})}>{item} ×</Chip>):<Chip type="button" disabled>Todas as áreas</Chip>}</Chips></FieldGroup>
      <FieldGroup><span>Raio de busca: {formatRadius(draft.radius)} km</span><RadiusControls><RadiusTrack><input type="range" min="0" max="1000" step="1" value={sliderFromRadius(draft.radius)} aria-label="Raio da busca" aria-valuetext={`${formatRadius(draft.radius)} km`} onChange={event=>{const radius=radiusFromSlider(Number(event.target.value));setDraft(current=>({...current,radius}));setFilter(current=>({...current,radius}));}}/><RadiusEnds><span>0 km</span><span>4.178 km</span></RadiusEnds></RadiusTrack><RadiusExact><input type="text" inputMode="numeric" value={formatRadius(draft.radius)} aria-label="Raio exato em quilômetros" onChange={event=>{const radius=Math.min(MAX_RADIUS,Math.max(0,Number(event.target.value.replace(/\D/g,''))||0));setDraft(current=>({...current,radius}));setFilter(current=>({...current,radius}));}}/><span>km</span></RadiusExact></RadiusControls></FieldGroup>
      <Online><input type="checkbox" checked={draft.online} onChange={event=>setDraft({...draft,online:event.target.checked})}/>Somente online</Online>
      <Actions><Button type="button" onClick={()=>setFilter({...draft})}>Aplicar filtro</Button><Secondary type="button" onClick={()=>{setDraft(initial);setFilter(initial);setArea('')}}>Limpar filtros</Secondary></Actions>
    </Filters>
    <ResultsTitle><div><h2>Profissionais próximos</h2><p>Mapa e lista usam sempre o mesmo recorte.</p></div><Count aria-label={professionals?`${professionals.length} profissionais`:undefined}>{professionals?.length??'–'}</Count></ResultsTitle>
    <MapArea><LocationMap point={location.data?.location} markers={markers} selectedId={selected} onSelect={selectMarker} radiusKm={filter.radius}/></MapArea>
    <Applied aria-label="Filtros aplicados"><span>Raio: {formatRadius(filter.radius)} km</span><span>{filter.type==='Todos'?'Todos os atendimentos':filter.type}</span>{filter.areas.map(item=><span key={item}>{item}</span>)}{filter.online&&<span>Somente online</span>}</Applied>
    <RemoteStatus {...remote}/>
    {!!professionals?.length&&<Summary><SummaryIcon aria-hidden="true">KM</SummaryIcon><div><strong>Ordenado por proximidade</strong><p>Profissionais dentro de {formatRadius(filter.radius)} km, por proximidade.</p></div></Summary>}
    {professionals?.map(person=><Profile key={person.id} aria-current={selected===person.id?'true':undefined}><Avatar aria-hidden="true">{person.name.split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()}</Avatar><ProfileInfo><button type="button" onClick={()=>setSelected(person.id)} aria-label={`Mostrar ${person.displayName||person.name} no mapa`}>{person.displayName||person.name}</button><p>{person.city&&person.distanceKm>100?`${person.city}/${person.uf} · `:''}OAB/{person.oab} · {person.areas.join(' · ')} · {formatDistance(person.distanceKm)} km</p></ProfileInfo><Status $online={person.online}>{person.online?'ONLINE':'OFFLINE'}</Status><ProfileLink href={'/cliente/profissional?id='+encodeURIComponent(person.id)} aria-label={`Ver perfil de ${person.displayName||person.name}`}>›</ProfileLink></Profile>)}
    {professionals?.length===0&&<Card>Nenhum profissional encontrado. {filter.radius<MAX_RADIUS?'Experimente ampliar o raio.':'Revise os filtros.'}</Card>}
  </MainContainer>;
}
