'use client';
import OnboardingLegal from '../OnboardingLegal';
import {Button} from '../../styles/forms';
import type {ClientFlow} from '../../hooks/useClientOnboarding';
export default function ClientLegalStep({flow}:{flow:ClientFlow}){return <OnboardingLegal profile="Cliente"><Button disabled={flow.busy} onClick={flow.finish}>Concluir onboarding</Button></OnboardingLegal>}
