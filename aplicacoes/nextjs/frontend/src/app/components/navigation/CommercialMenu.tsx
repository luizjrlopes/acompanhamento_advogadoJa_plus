'use client';
import {useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import styled from 'styled-components';
import {useRegistrationDraft} from '../../store/RegistrationDraft';
import {logout,logoutAll} from '../../services/gateways';

export type Area='Cliente'|'Advogado'|'Estudante';
export const areaHome:Record<Area,string>={Cliente:'/cliente',Advogado:'/advogado',Estudante:'/estudante'};
const links:Record<Area,[string,string][]>={Cliente:[['Início','/cliente'],['Localização','/cliente/localizacao'],['Minhas solicitações','/cliente/solicitacoes'],['Contatos liberados','/cliente/contatos'],['Meu perfil','/conta/perfil'],['Planos','/planos']],Advogado:[['Início','/advogado'],['Atendimentos','/advogado/atendimentos'],['Meu perfil','/conta/perfil'],['Dados profissionais','/advogado/dados-profissionais'],['Disponibilidade','/advogado/disponibilidade'],['Planos','/planos'],['IA Jurídica','/advogado/ia'],['Escritório','/escritorio']],Estudante:[['Início Estudante','/estudante'],['Catálogo','/estudante/catalogo'],['Meus cursos','/estudante/meus-cursos'],['Minha assinatura','/planos'],['Dados acadêmicos','/estudante/dados-academicos']]} ;

const Layer=styled.div`position:fixed;inset:0;z-index:100;display:flex;`;
const Backdrop=styled.button`position:absolute;inset:0;width:100%;height:100%;border:0;background:#07101e99;cursor:default;`;
const Panel=styled.aside`position:relative;z-index:1;display:flex;flex-direction:column;width:300px;max-width:88vw;height:100%;min-height:0;background:var(--drawer);color:#fff;box-shadow:8px 0 24px #10233f30;`;
const Account=styled.div`display:flex;align-items:center;gap:12px;padding:26px 18px 17px;`;
const Initials=styled.span`display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:50%;background:#dbeafe;color:#1e3a8a;font-size:18px;font-weight:800;`;
const AccountText=styled.div`display:grid;gap:4px;min-width:0;strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}small{color:#bfd4f4;font-size:10px;font-weight:700;text-transform:uppercase}`;
const Navigation=styled.nav`flex:1;min-height:0;overflow:auto;padding:12px;`;
const Group=styled.p`padding:12px 8px 7px;color:#b8c8e8;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.03em;`;
const MenuLink=styled(Link)`display:flex;align-items:center;min-height:48px;padding:10px;border-radius:9px;color:#fff;text-decoration:none;font-size:13px;font-weight:600;&:hover,&[aria-current='page']{background:#ffffff1c}&[aria-current='page']{font-weight:800}`;
const Footer=styled.div`display:grid;gap:10px;flex:none;padding:12px;border-top:1px solid #ffffff20;background:#00000019;`;
const Exit=styled.button`padding:8px;border:0;background:none;color:#fff;text-align:left;font-size:13px;font-weight:800;`;
const ExitAll=styled.button`min-height:38px;padding:8px;border:0;border-radius:30px;background:#ffffff19;color:#fff;font-size:13px;font-weight:800;`;
const Confirm=styled.div`display:grid;gap:8px;padding:10px;border-radius:10px;background:#243258;font-size:13px;button{min-height:36px;border:1px solid #ffffff55;border-radius:8px;background:#ffffff19;color:#fff;font-weight:700}`;

export default function CommercialMenu({area,roles,studentAccess,userName,onClose}:{area:Area;roles:readonly string[];studentAccess:boolean;userName:string;onClose:()=>void}){
  const [error,setError]=useState('');
  const [pending,setPending]=useState<boolean|null>(null);
  const {clear}=useRegistrationDraft();
  const pathname=usePathname();
  const initials=userName.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join('')||'AJ';
  async function leave(all:boolean){try{await(all?logoutAll():logout());clear();window.dispatchEvent(new Event('aj-session-changed'));window.location.assign('/entrar')}catch{setError('Não foi possível sair.');setPending(null)}}
  return <Layer>
    <Backdrop aria-label="Fechar menu" onClick={onClose}/>
    <Panel aria-label="Menu lateral">
      <Account><Initials aria-hidden="true">{initials}</Initials><AccountText><strong>{userName||'Minha conta'}</strong><small>Área {area}</small></AccountText></Account>
      <Navigation aria-label="Menu principal">
        {(['Cliente','Advogado','Estudante'] as const).filter(r=>r==='Estudante'?studentAccess:roles.includes(r)).map(r=><div key={r}>
          <Group>Área {r}</Group>
          {links[r].map(([label,href])=><MenuLink key={`${r}-${href}`} href={href} aria-current={pathname===href?'page':undefined} onClick={onClose}>{label}</MenuLink>)}
          {r==='Cliente'&&<MenuLink href="/conta/configuracoes" aria-current={pathname==='/conta/configuracoes'?'page':undefined} onClick={onClose}>Configurações</MenuLink>}
        </div>)}
        {!roles.includes('Cliente')&&<MenuLink href="/conta/configuracoes" aria-current={pathname==='/conta/configuracoes'?'page':undefined} onClick={onClose}>Configurações</MenuLink>}
        <MenuLink href="/conta/suporte" aria-current={pathname==='/conta/suporte'?'page':undefined} onClick={onClose}>Suporte</MenuLink>
      </Navigation>
      <Footer>
        {pending===null?<><Exit onClick={()=>setPending(false)}>Sair</Exit><ExitAll onClick={()=>setPending(true)}>Sair de todos os dispositivos</ExitAll></>:<Confirm role="group" aria-label="Confirmar saída"><p>{pending?'Encerrar todas as sessões?':'Encerrar a sessão atual?'}</p><button onClick={()=>void leave(pending)}>Confirmar saída</button><button onClick={()=>setPending(null)}>Voltar</button></Confirm>}
        {error&&<p role="alert">{error}</p>}
      </Footer>
    </Panel>
  </Layer>;
}
