'use client';
import {Button} from '../../styles/forms';
import type {LawyerFlow} from '../../hooks/useLawyerOnboarding';
export default function LawyerCompleteStep({flow}:{flow:LawyerFlow}){return <><h2>Cadastro profissional concluído</h2><p>{flow.status?.validated?'OAB validada.':'A validação da OAB está em análise; o acesso profissional permanece restrito.'}</p><Button disabled={flow.busy} onClick={flow.enter}>Continuar</Button></>}
