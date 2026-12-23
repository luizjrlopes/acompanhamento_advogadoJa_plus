'use client';
import styled from 'styled-components';
import {Button,Notice} from '../../styles/forms';
import type {ClientFlow} from '../../hooks/useClientOnboarding';

const Completion=styled.section`
  width:100%;max-width:520px;margin:0 auto;padding:32px 24px 36px;
  display:grid;justify-items:center;text-align:center;
  border:1px solid #dbe3ee;border-radius:18px;background:#fff;
`;
const Check=styled.span`
  width:64px;height:64px;display:grid;place-items:center;margin-bottom:24px;
  border-radius:50%;background:#10233f;color:#fff;font-size:30px;font-weight:800;
  box-shadow:0 12px 28px #10233f2e;
`;
const Heading=styled.h2`max-width:430px;margin:0 0 14px;color:#10233f;font-size:28px;font-weight:700;line-height:1.2;`;
const Description=styled.p`margin:0;color:#516079;font-size:16px;line-height:1.5;`;
const Start=styled(Button)`width:100%;min-height:54px;margin-top:32px;border-radius:12px;`;

export default function ClientCompleteStep({flow}:{flow:ClientFlow}){
 return <Completion><Check aria-hidden="true">✓</Check><Heading>Tudo pronto para começar</Heading><Description>Você já pode encontrar profissionais.</Description><Start disabled={flow.busy} onClick={flow.enter}>Ir para início</Start>{flow.error&&<Notice role="alert">{flow.error}</Notice>}</Completion>;
}
