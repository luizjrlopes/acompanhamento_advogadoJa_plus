'use client';import {Notice,Secondary} from '../styles/forms';
export default function RemoteStatus({loading,error,reload}:{loading:boolean;error:string;reload:()=>void}){return loading?<p role="status">Carregando...</p>:error?<><Notice role="alert">{error}</Notice><Secondary onClick={reload}>Tentar novamente</Secondary></>:null;}
