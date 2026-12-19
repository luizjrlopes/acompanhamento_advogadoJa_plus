'use client';
import {Button,Secondary} from '../../styles/forms';
import type {LawyerFlow} from '../../hooks/useLawyerOnboarding';
export default function LawyerReviewStep({flow}:{flow:LawyerFlow}){return <><h2>Revisão profissional</h2><p>Dados da OAB enviados para análise.</p><p>Escritório: {flow.createOffice?'Criar após concluir o cadastro':'Agora não'}</p><Button onClick={()=>flow.setStep('legal')}>Continuar</Button><Secondary onClick={()=>flow.setStep('office')}>Voltar</Secondary></>}
