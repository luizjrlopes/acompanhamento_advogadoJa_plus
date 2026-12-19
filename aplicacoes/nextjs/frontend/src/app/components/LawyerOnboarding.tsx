'use client';
import type {ReactNode} from 'react';
import PublicPage from './PublicPage';
import OnboardingLegal from './OnboardingLegal';
import LawyerProfessionalStep from './onboarding/LawyerProfessionalStep';
import LawyerOfficeStep from './onboarding/LawyerOfficeStep';
import LawyerReviewStep from './onboarding/LawyerReviewStep';
import LawyerCompleteStep from './onboarding/LawyerCompleteStep';
import {Card,Button,Secondary,Notice} from '../styles/forms';
import {useLawyerOnboarding} from '../hooks/useLawyerOnboarding';
export default function LawyerOnboarding({children}:{children:ReactNode}){const flow=useLawyerOnboarding();if(flow.status?.complete)return <>{children}</>;if(flow.status&&flow.step==='legal')return <OnboardingLegal profile="Advogado"><Button disabled={flow.busy} onClick={flow.finish}>Concluir cadastro profissional</Button>{flow.error&&<Notice role="alert">{flow.error}</Notice>}</OnboardingLegal>;return <PublicPage layoutB compactHeader title="Cadastro profissional"><Card>{!flow.status&&<><p role="status">Consultando cadastro profissional...</p>{flow.error&&<Secondary onClick={()=>void flow.run(flow.refresh)}>Tentar novamente</Secondary>}</>}{flow.status&&flow.step==='professional'&&<LawyerProfessionalStep flow={flow}/>} {flow.status&&flow.step==='office'&&<LawyerOfficeStep flow={flow}/>} {flow.status&&flow.step==='review'&&<LawyerReviewStep flow={flow}/>} {flow.status&&flow.step==='complete'&&<LawyerCompleteStep flow={flow}/>} {flow.error&&flow.status&&<Notice role="alert">{flow.error}</Notice>}</Card></PublicPage>}
