'use client';
import {useEffect,useState,useCallback} from 'react';
export function useRemoteData<T>(load:()=>Promise<T>){
 const [data,setData]=useState<T>();const [error,setError]=useState('');const [loading,setLoading]=useState(true);const [revision,setRevision]=useState(0);
 const reload=useCallback(()=>setRevision(n=>n+1),[]);
 useEffect(()=>{let active=true;setLoading(true);setError('');setData(undefined);Promise.resolve().then(load).then(v=>{if(active)setData(v);},()=>{if(active)setError('Não foi possível carregar os dados.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[load,revision]);
 return {data,setData,error,loading,reload};
}
