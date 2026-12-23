'use client';
import {useEffect,useRef,useState} from 'react';
export type MapPoint={lat:number;lon:number;id?:string;label?:string;simulated?:boolean};
type Leaflet={map:(el:HTMLElement)=>any;tileLayer:(url:string,options:object)=>any;marker:(point:number[])=>any;circle?:(point:number[],options:object)=>any};
const EMPTY_MARKERS:MapPoint[]=[];
let loading:Promise<Leaflet>|undefined;
function loadLeaflet():Promise<Leaflet>{
 if(loading)return loading;
 const browser=window as unknown as {L?:Leaflet};
 const css=new Promise<void>((resolve,reject)=>{
  let link=document.getElementById('aj-leaflet-css') as HTMLLinkElement|null;
  if(link?.dataset.loaded==='true'){resolve();return}
  const fresh=!link;
  if(!link){link=document.createElement('link');link.id='aj-leaflet-css';link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'}
  const target=link;
  target.addEventListener('load',()=>{target.dataset.loaded='true';resolve()},{once:true});
  target.addEventListener('error',()=>{target.remove();reject(new Error('Estilo do mapa indisponível'))},{once:true});
  if(fresh)document.head.append(target);
 });
 const js=browser.L?Promise.resolve(browser.L):new Promise<Leaflet>((resolve,reject)=>{
  let script=document.getElementById('aj-leaflet-js') as HTMLScriptElement|null;
  if(script)script.remove();
  script=document.createElement('script');script.id='aj-leaflet-js';script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  script.onload=()=>browser.L?resolve(browser.L):reject(new Error('Leaflet indisponível'));
  script.onerror=()=>{script?.remove();reject(new Error('Mapa indisponível'))};
  document.head.append(script);
 });
 loading=Promise.all([css,js]).then(([,L])=>L).catch(error=>{loading=undefined;throw error});
 return loading;
}
export default function LocationMap({point,markers=EMPTY_MARKERS,selectedId,onSelect,radiusKm}:{point?:MapPoint|null;markers?:MapPoint[];selectedId?:string;onSelect?:(id:string)=>void;radiusKm?:number}){
 const element=useRef<HTMLDivElement>(null),map=useRef<any>(null),leaflet=useRef<Leaflet|null>(null),tile=useRef<any>(null);
 const pointLayer=useRef<any>(null),radiusLayer=useRef<any>(null),markerLayers=useRef(new Map<string,{layer:any;lat:number;lon:number;label?:string}>()),onSelectRef=useRef(onSelect);
 const [error,setError]=useState(false),[retry,setRetry]=useState(0),[ready,setReady]=useState(false);
 onSelectRef.current=onSelect;
 useEffect(()=>{
  let active=true;let observer:ResizeObserver|undefined;let resize:(()=>void)|undefined;setError(false);setReady(false);
  loadLeaflet().then(L=>{
   if(!active||!element.current)return;
   leaflet.current=L;
   const instance=L.map(element.current).setView([-10.9472,-37.0731],11);map.current=instance;
   const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19});
   layer.on('tileerror',()=>{if(active)setError(true)});layer.addTo(instance);tile.current=layer;
   if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(()=>instance.invalidateSize());observer.observe(element.current)}
   else{resize=()=>instance.invalidateSize();window.addEventListener('resize',resize)}
   requestAnimationFrame(()=>{if(active)instance.invalidateSize()});setReady(true);
  }).catch(()=>{if(active)setError(true)});
  return()=>{active=false;observer?.disconnect();if(resize)window.removeEventListener('resize',resize);tile.current?.off('tileerror');markerLayers.current.clear();pointLayer.current=null;radiusLayer.current=null;map.current?.remove();map.current=null;leaflet.current=null;tile.current=null};
 },[retry]);
 useEffect(()=>{
  const instance=map.current,L=leaflet.current;if(!ready||!instance||!L)return;
  pointLayer.current?.remove();radiusLayer.current?.remove();pointLayer.current=null;radiusLayer.current=null;
  if(point){pointLayer.current=L.marker([point.lat,point.lon]).addTo(instance);if(radiusKm&&L.circle)radiusLayer.current=L.circle([point.lat,point.lon],{radius:radiusKm*1000}).addTo(instance)}
  const current=new Set<string>();
  markers.forEach((item,index)=>{
   const key=item.id||'point:'+index;current.add(key);const existing=markerLayers.current.get(key);
   if(existing){if(existing.lat!==item.lat||existing.lon!==item.lon)existing.layer.setLatLng([item.lat,item.lon]);if(existing.label!==item.label&&item.label){const content=document.createElement('span');content.textContent=item.label;existing.layer.bindPopup(content)}markerLayers.current.set(key,{layer:existing.layer,lat:item.lat,lon:item.lon,label:item.label})}
   else{const layer=L.marker([item.lat,item.lon]).addTo(instance);if(item.label){const content=document.createElement('span');content.textContent=item.label;layer.bindPopup(content)}if(item.id)layer.on('click',()=>onSelectRef.current?.(item.id!));markerLayers.current.set(key,{layer,lat:item.lat,lon:item.lon,label:item.label})}
  });
  for(const [key,value] of markerLayers.current)if(!current.has(key)){value.layer.off('click');value.layer.remove();markerLayers.current.delete(key)}
  const center=point?[point.lat,point.lon]:markers.length?[markers[0].lat,markers[0].lon]:[-10.9472,-37.0731];
  if(radiusLayer.current)instance.fitBounds(radiusLayer.current.getBounds(),{padding:[20,20],maxZoom:14});
  else if(markers.length)instance.fitBounds([center,...markers.map(item=>[item.lat,item.lon])],{padding:[20,20],maxZoom:14});
  else instance.setView(center,14);
  instance.invalidateSize();
 },[ready,point?.lat,point?.lon,markers,radiusKm]);
 useEffect(()=>{if(!ready)return;for(const [id,value] of markerLayers.current){if(id===selectedId)value.layer.openPopup?.();else value.layer.closePopup?.()}},[ready,selectedId,markers]);
 return <><div ref={element} aria-label="Mapa de localização" style={{height:'var(--map-height)',width:'100%',borderRadius:'var(--radius-card)',overflow:'hidden'}}/>{error&&<p role="status">Mapa indisponível. Você pode continuar sem a visualização. <button type="button" onClick={()=>setRetry(value=>value+1)}>Tentar novamente</button></p>}{point?.simulated&&<small>Coordenada simulada para homologação; não representa uma localização verificada.</small>}{!point&&!markers.length&&<small>Mapa de referência, não representa sua localização.</small>}</>;
}
