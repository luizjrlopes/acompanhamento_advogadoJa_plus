'use client';
import OnboardingLegal from '../OnboardingLegal';
import type {ClientFlow} from '../../hooks/useClientOnboarding';
export default function ClientLegalStep({flow}:{flow:ClientFlow}){return <OnboardingLegal profile="Cliente" onBack={()=>flow.setStep('preferences')} onComplete={flow.finish} completeLabel="Concluir onboarding" completeBusy={flow.busy} completeError={flow.error}/>}
