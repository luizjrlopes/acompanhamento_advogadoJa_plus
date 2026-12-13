'use client';
import {useEffect,useState} from 'react';
export function useResendCountdown(){const [deadline,setDeadline]=useState(0);const [now,setNow]=useState(0);useEffect(()=>{if(!deadline)return;const tick=()=>setNow(Date.now());tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);},[deadline]);return {seconds:Math.max(0,Math.ceil((deadline-now)/1000)),start:()=>{const t=Date.now();setNow(t);setDeadline(t+60000);}};}
