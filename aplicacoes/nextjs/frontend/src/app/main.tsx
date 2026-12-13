'use client';
import {useRouter} from 'next/navigation';import {useEffect} from 'react';import styled from 'styled-components';
const Splash=styled.main`min-height:100dvh;display:grid;place-items:center;padding:28px;background:radial-gradient(circle at 50% 20%,#284e7d 0%,#10233f 48%,#08172d 100%);color:white;`;
const Start=styled.button`border:0;background:none;color:inherit;text-align:center;padding:0;`;
const SymbolBox=styled.span`display:grid;place-items:center;width:76px;height:76px;border-radius:24px;background:#10233f;box-shadow:0 10px 22px #0000002e;margin:auto;`;
const Symbol=styled.img`width:41.03px;height:41.03px;object-fit:contain;`;
const Wordmark=styled.h1`margin-top:22px;font-size:31.04px;letter-spacing:-1.24px;line-height:31.04px;font-weight:700;`;
const Plus=styled.i`color:#d6ac60;`;
export default function Main(){const router=useRouter();useEffect(()=>{const timer=setTimeout(()=>router.replace('/boas-vindas'),1200);return()=>clearTimeout(timer);},[router]);return <Splash><Start aria-label="Toque para continuar" onClick={()=>router.replace('/boas-vindas')}><SymbolBox><Symbol src="/assets/asset_00.svg" alt=""/></SymbolBox><Wordmark>AdvogadoJá<Plus>Plus</Plus></Wordmark></Start></Splash>;}
