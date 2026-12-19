'use client';
import {Button,Secondary} from '../../styles/forms';
import type {LawyerFlow} from '../../hooks/useLawyerOnboarding';
export default function LawyerOfficeStep({flow}:{flow:LawyerFlow}){return <><h2>Escritório (opcional)</h2><p>{flow.status?.validated?'Você pode criar seu escritório ou continuar sem ele.':'A criação do escritório estará disponível após validação da OAB.'}</p>{flow.status?.validated&&<Button onClick={()=>{flow.setCreateOffice(true);flow.setStep('review')}}>Criar meu escritório</Button>}<Secondary onClick={()=>{flow.setCreateOffice(false);flow.setStep('review')}}>Agora não</Secondary></>}
