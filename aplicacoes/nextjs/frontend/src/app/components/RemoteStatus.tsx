'use client';import {Notice,Secondary} from '../styles/forms';import Loading from './Loading';
export default function RemoteStatus({loading,error,reload}:{loading:boolean;error:string;reload:()=>void}){return loading?<Loading/>:error?<><Notice role="alert">{error}</Notice><Secondary onClick={reload}>Tentar novamente</Secondary></>:null;}
