'use client';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {lawyerOnboarding,verifyOab,completeLawyer} from '../auth/onboarding';
export type LawyerStatus={submitted:boolean;validated:boolean;complete:boolean};
export type LawyerStep='professional'|'office'|'review'|'legal'|'complete';
export function useLawyerOnboarding(){
 const router=useRouter();
 const [status,setStatus]=useState<LawyerStatus>();
 const [number,setNumber]=useState('');
 const [uf,setUf]=useState('');
 const [selected,setSelected]=useState<string[]>([]);
 const [step,setStep]=useState<LawyerStep>('professional');
 const [createOffice,setCreateOffice]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 async function run(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn()}catch{setError('Não foi possível continuar. Tente novamente.')}finally{setBusy(false)}}
 async function refresh(){const data=await lawyerOnboarding();setStatus(data);if(data.submitted&&step==='professional')setStep('office')}
 useEffect(()=>{void run(async()=>{const data=await lawyerOnboarding();setStatus(data);if(data.submitted)setStep('office')})},[]);
 function submitProfessional(){void run(async()=>{await verifyOab({number,uf,areas:selected});const data=await lawyerOnboarding();setStatus(data);if(data.submitted)setStep('office')})}
 function finish(){void run(async()=>{await completeLawyer();setStep('complete')})}
 function enter(){void run(async()=>{const data=await lawyerOnboarding();if(!data.complete)throw new Error('Cadastro incompleto');setStatus(data);router.replace(createOffice?'/escritorio/criar':'/advogado')})}
 return{status,number,setNumber,uf,setUf,selected,setSelected,step,setStep,createOffice,setCreateOffice,busy,error,run,refresh,submitProfessional,finish,enter};
}
export type LawyerFlow=ReturnType<typeof useLawyerOnboarding>;
