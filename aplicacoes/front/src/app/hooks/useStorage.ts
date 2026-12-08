import {useEffect,useState} from 'react';
// Exclusivamente preferências não sensíveis. Nunca armazenar senhas, JWT ou cadastro.
export function useStorage<T>(key:string,initial:T){const [value,setValue]=useState(initial);const [ready,setReady]=useState(false);useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw)setValue(JSON.parse(raw))}catch{}setReady(true)},[key]);useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(value))}catch{}},[key,value,ready]);return [value,setValue] as const;}
