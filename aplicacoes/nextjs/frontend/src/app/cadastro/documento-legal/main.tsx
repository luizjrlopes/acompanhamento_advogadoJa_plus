'use client';
import {useEffect,useState} from 'react';import Link from 'next/link';import PublicPage from '@/app/components/PublicPage';import {Card} from '@/app/styles/forms';
export default function Main(){const [tipo,setTipo]=useState('');useEffect(()=>setTipo(new URLSearchParams(window.location.search).get('tipo')||''),[]);return <PublicPage title={tipo==='privacidade'?'Política de Privacidade':'Termos de Uso'}><Card><p>Documento oficial ainda não disponibilizado.</p><Link href="/cadastro/termos-privacidade">Voltar</Link></Card></PublicPage>;}
