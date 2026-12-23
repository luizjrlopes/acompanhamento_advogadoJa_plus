'use client';
import {useRouter} from 'next/navigation';
import styled from 'styled-components';
import EntrySessionGate from '../components/EntrySessionGate';
const Welcome = styled.main`min-height:100dvh;background:#eef2f6;`;
const Panel = styled.section`background:#fff;display:flex;flex-direction:column;min-height:100dvh;width:100%;
  @media (min-width:768px) {
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
`;
const Hero = styled.img`display:block;width:100%;height:363.78px;min-height:288.04px;object-fit:cover;object-position:50% 0%;background:#dce7f4;
  @media (min-width:768px) { height:100%; min-height:100dvh; }
`;
const Content = styled.div`display:flex;flex-direction:column;flex:1;padding:30px 24px 26px;
  @media (min-width:768px) { justify-content:center; padding-inline:clamp(24px,5vw,80px); }
`;
const Wordmark = styled.div`margin-bottom:10px;font-size:12px;letter-spacing:1.08px;color:#b88932;font-weight:800;text-transform:uppercase;`;
const Plus = styled.i`color:#936c26;`;
const Heading = styled.h1`font-size:28px;letter-spacing:-.98px;line-height:30.24px;color:#10233f;font-weight:700;`;
const Description = styled.p`margin:15px 0 26px;font-size:16px;line-height:25.6px;color:#667085;`;
const Continue = styled.button`margin-top:auto;width:100%;min-height:54px;border:0;border-radius:13px;padding:14px 18px;background:#10233f;color:white;font-size:14px;font-weight:800;
  @media (min-width:768px) { margin-top:0; }
`;
function WelcomeContent(){const router=useRouter();return <Welcome><Panel><Hero src="/assets/asset_14.webp" alt="Profissionais da advocacia"/><Content><Wordmark>AdvogadoJá<Plus>Plus</Plus></Wordmark><Heading>Olá! Bem-vindo ao AdvogadoJáPlus</Heading><Description>Conectamos pessoas e profissionais da advocacia de forma simples e segura.</Description><Continue onClick={()=>router.push('/entrar')}>Continuar</Continue></Content></Panel></Welcome>;}

export default function Main() { return <EntrySessionGate><WelcomeContent /></EntrySessionGate>; }
