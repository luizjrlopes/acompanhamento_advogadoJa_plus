'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import type {Channel} from '../auth/conta';
import {geocode,saveLocation,saveContactPreferences,completeClient,type Point} from '../auth/onboarding';
export type ClientStep='location'|'unavailable'|'manual'|'confirm'|'preferences'|'legal'|'complete';
export function useClientOnboarding(onComplete:()=>void){const router=useRouter();const [step,setStep]=useState<ClientStep>('location'),[point,setPoint]=useState<Point|null>(null),[city,setCity]=useState(''),[uf,setUf]=useState(''),[channels,setChannels]=useState<Channel[]>([]),[time,setTime]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
async function run(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn()}catch(e){setError(e instanceof Error?e.message:'Não foi possível continuar.')}finally{setBusy(false)}}
function locate(){setError('');if(!navigator.geolocation){setStep('unavailable');return}setBusy(true);navigator.geolocation.getCurrentPosition(v=>{setBusy(false);if(v.coords.accuracy>100){setStep('unavailable');return}setPoint({lat:v.coords.latitude,lon:v.coords.longitude});setStep('confirm')},()=>{setBusy(false);setStep('unavailable')},{enableHighAccuracy:true,timeout:10000,maximumAge:0})}
function manual(){void run(async()=>{setPoint(await geocode(city,uf));setStep('confirm')})}
function confirm(){if(!point)return;void run(async()=>{await saveLocation(point);setStep('preferences')})}
function preferences(){void run(async()=>{await saveContactPreferences(channels,time.trim());setStep('legal')})}
function finish(){void run(async()=>{await completeClient();setStep('complete')})}
function enter(){onComplete();router.replace('/cliente')}
return{step,setStep,point,city,setCity,uf,setUf,channels,setChannels,time,setTime,error,busy,locate,manual,confirm,preferences,finish,enter}}
export type ClientFlow=ReturnType<typeof useClientOnboarding>;
