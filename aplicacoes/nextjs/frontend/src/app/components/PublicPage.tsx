'use client';
import type {ReactNode} from 'react';
import styled from 'styled-components';
import PublicHeader from './Headers/PublicHeader';
import {Button, Content, Frame, Title} from '../styles/forms';

const EntryFrame = styled(Frame)`
  > header { justify-content: flex-start; padding: 10px 18px; }
  > h1 {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 9px 18px;
    font-size: 13px;
    line-height: 19px;
    text-align: start;
  }
  h2 { font-size: 27px; line-height: 32px; overflow-wrap: anywhere; }
  ${Button} { min-height: 54px; border-radius: 13px; font-size: 14px; font-weight: 800; }
`;

export const EntryIntro = styled.div`
  display: grid;
  gap: 8px;
  p { color: #667085; font-size: 14px; line-height: 21px; }
`;

type PublicPageProps = { title: string; children: ReactNode; compact?: boolean };

export default function PublicPage({title, children, compact}: PublicPageProps) {
  const PageFrame = compact ? EntryFrame : Frame;
  return (
    <PageFrame>
      <PublicHeader />
      <Title>{title}</Title>
      <Content>{children}</Content>
    </PageFrame>
  );
}
