'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <div role="alert"><p>Não foi possível carregar esta tela.</p><button onClick={reset}>Tentar novamente</button></div>;}
