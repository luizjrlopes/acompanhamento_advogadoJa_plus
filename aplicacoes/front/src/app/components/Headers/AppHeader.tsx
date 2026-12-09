"use client";
import {frontPath} from '@/app/utils/deployPaths';
import {createGlobalStyle} from 'styled-components';
const HeaderStyle=createGlobalStyle`
.aj-layout-app-header{position:relative;z-index:35;min-height:64px!important;width:100%;display:grid!important;grid-template-columns:42px minmax(0,1fr) 42px!important;gap:10px;align-items:center;padding:10px 18px!important;background:#10233f!important;color:#fff!important;box-shadow:0 4px 14px rgba(16,35,63,.18);font-family:Inter,"Plus Jakarta Sans","Segoe UI",Arial,sans-serif}
.aj-layout-app-header.aj-public{grid-template-columns:minmax(0,1fr)!important;padding:10px 18px!important}
.aj-layout-brand{min-width:0;display:flex;align-items:center;gap:9px}
.aj-layout-brand img{width:28px;height:28px;flex:none;object-fit:contain;filter:brightness(0) invert(1)}
.aj-layout-brand-copy{min-width:0;display:flex;flex-direction:column;justify-content:center}
.aj-layout-brand-copy strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:16px;line-height:1.16;letter-spacing:-.02em;font-weight:800}
.aj-layout-brand-copy small{font-size:9px;margin-top:2px;letter-spacing:.075em;text-transform:uppercase;font-weight:800;opacity:.74}
.aj-layout-icon-button{width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:10px;background:#ffffff14;color:#fff;cursor:pointer;padding:0}
.aj-layout-icon-button:hover{background:#ffffff15}
.aj-layout-icon-button:focus-visible,.aj-layout-drawer button:focus-visible{outline:3px solid #9bc1fa;outline-offset:2px}
.aj-layout-icon-button.app-menu-button{display:grid;place-content:center;gap:4px}
.aj-layout-icon-button.app-menu-button span{display:block;width:18px;height:2px;border-radius:2px;background:currentColor}
.aj-layout-icon-button.app-notifications{position:relative;justify-self:end}
.aj-layout-icon-button.app-notifications svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.aj-layout-badge{position:absolute;top:1px;right:1px;min-width:15px;height:15px;padding:0 3px;border:0;border-radius:10px;display:grid;place-items:center;background:#d9b65b;color:#10233f;font-size:10px;font-weight:800}
.aj-layout-app-header.aj-public .app-menu-button,.aj-layout-app-header.aj-public .app-notifications{display:none!important}
.brand-plus{display:inline-block;color:#d9b65b;font-size:.58em;transform:translateY(-.15em) rotate(-16deg);margin-left:2px;vertical-align:super}
.aj-layout-brand-copy strong{overflow:visible}
.aj-layout-app-header.aj-board{grid-template-columns:minmax(0,1fr)!important;padding:10px 18px!important}
.aj-layout-app-header.aj-public,.aj-layout-app-header.aj-board{position:sticky;top:0}
`;
type Props=({variant:'routes'}|{variant:'board';profile:'Cliente'|'Advogado'}|{variant:'home';profile:'Cliente'|'Advogado'|'Estudante';notifications:number;onMenu:()=>void;onNotifications:()=>void}) & {title?:string};
export default function AppHeader(p:Props){return <><HeaderStyle/><header className={'aj-layout-app-header '+(p.variant==='home'?'aj-internal':p.variant==='board'?'aj-board':'aj-public')}>
{p.variant==='home'&&<button type="button" className="aj-layout-icon-button app-menu-button" aria-label="Abrir menu" onClick={p.onMenu}><span/><span/><span/></button>}
<div className="aj-layout-brand"><img src={frontPath("/identidade/aj-header-logo.svg")} alt="AdvogadoJá Plus"/><div className="aj-layout-brand-copy"><strong>AdvogadoJá<sup className="brand-plus">Plus</sup></strong>{p.variant!=='routes'&&<small>{p.profile}</small>}</div></div>
{p.variant==='home'&&<button type="button" className="aj-layout-icon-button app-notifications" aria-label="Notificações" onClick={p.onNotifications}><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>{p.notifications>0&&<span className="aj-layout-badge">{p.notifications}</span>}</button>}</header>{p.title&&<TitleHeader title={p.title}/>}</>}
export function TitleHeader({title}:{title:string}){return <div className="aj-shared-title" style={{width:"100%",minHeight:38,padding:"10px 18px",borderBottom:"1px solid #dbe3ee",background:"#fff",color:"#10233f",font:"700 13px/1.35 Inter, Arial, sans-serif",flexShrink:0}}>{title}</div>}
