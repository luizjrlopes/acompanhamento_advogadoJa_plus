 'use client';
import {centralPath} from './utils/deployPaths';
import {useEffect} from 'react';import Link from 'next/link';
export default function Page(){useEffect(()=>{window.location.replace(centralPath('/index.html'))},[]);return <main style={{padding:24}}><h1>AdvogadoJá Plus — Projeto 14</h1><p><a href={centralPath("/index.html")}>Abrir Central de Engenharia</a></p><p><Link href="/app/">Abrir aplicação Next.js</Link></p></main>}
