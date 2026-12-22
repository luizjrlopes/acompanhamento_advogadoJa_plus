'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {emptyClientContact,contactFieldError,type ClientContactDraft} from '../components/ClientContactPreferences';
import {geocode,saveLocation,saveContactPreferences,completeClient,type Point} from '../auth/onboarding';
export type ClientStep='location'|'unavailable'|'manual'|'confirm'|'preferences'|'legal'|'complete';
export function useClientOnboarding(onComplete:()=>void){const router=useRouter();const [step,setStep]=useState<ClientStep>('location'),[point,setPoint]=useState<Point|null>(null),[city,setCity]=useState(''),[uf,setUf]=useState(''),[contact,setContact]=useState<ClientContactDraft>(emptyClientContact),[error,setError]=useState(''),[busy,setBusy]=useState(false);
async function run(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn()}catch(e){setError(e instanceof Error?e.message:'Não foi possível continuar.')}finally{setBusy(false)}}
function locate(){setError('');if(!navigator.geolocation){setStep('unavailable');return}setBusy(true);navigator.geolocation.getCurrentPosition(v=>{setBusy(false);if(v.coords.accuracy>100){setStep('unavailable');return}setPoint({lat:v.coords.latitude,lon:v.coords.longitude});setStep('confirm')},()=>{setBusy(false);setStep('unavailable')},{enableHighAccuracy:true,timeout:10000,maximumAge:0})}
function manual(){void run(async()=>{setPoint(await geocode(city,uf));setStep('confirm')})}
function confirm(){if(!point)return;void run(async()=>{await saveLocation(point);setStep('preferences')})}
function updateContact(patch:Partial<ClientContactDraft>){setContact(old=>({...old,...patch}));setError('')}
function preferences(){const problem=contactFieldError(contact);if(problem){setError(problem);return;}void run(async()=>{await saveContactPreferences({...contact,time:contact.periods.join(', ')});setStep('legal')})}
function skipPreferences(){void run(async()=>{await saveContactPreferences({...emptyClientContact,time:''});setContact(emptyClientContact);setStep('legal')})}
function finish(){void run(async()=>{await completeClient();setStep('complete')})}
function enter(){onComplete();router.replace('/cliente')}
return{step,setStep,point,city,setCity,uf,setUf,contact,updateContact,error,busy,locate,manual,confirm,preferences,skipPreferences,finish,enter}}
export type ClientFlow=ReturnType<typeof useClientOnboarding>;
