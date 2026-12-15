'use client';
import type {ReactNode} from 'react';
import styled from 'styled-components';
import PublicHeader from './Headers/PublicHeader';
import {Button, Card, Content, Frame, Title} from '../styles/forms';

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
`;

const EntryContent = styled(Content)`
  width: calc(100% - 36px);
  max-width: 640px;
  grid-template-columns: minmax(0, 1fr);
  padding: 20px 0 24px;
  overflow-wrap: anywhere;

  > ${Card} {
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    padding: 18px;
    border-radius: 18px;
  }
  form, label, input, select { min-width: 0; max-width: 100%; }
  h2 { font-size: 27px; line-height: 1.2; }
  ${Button} { min-height: 54px; border-radius: 12px; font-size: 14px; font-weight: 800; }

  @media (min-width: 700px) {
    padding-top: 40px;
    > ${Card} { padding: 24px; }
  }
`;

export const EntryIntro = styled.div`
  display: grid;
  align-content: start;
  font-size: 27px;
  line-height: 1.2;
  min-height: 2lh;
  gap: 8px;
  p { color: #667085; font-size: 14px; line-height: 21px; }
`;

export const EntryActions = styled.div`
  display: grid;
  gap: 12px;
  @media (min-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

type PublicPageProps = {
  title: string;
  children: ReactNode;
  compactHeader?: boolean;
  layoutB?: boolean;
};

export default function PublicPage({title, children, compactHeader, layoutB}: PublicPageProps) {
  const PageFrame = compactHeader ? EntryFrame : Frame;
  const Main = layoutB ? EntryContent : Content;
  return (
    <PageFrame>
      <PublicHeader />
      <Title>{title}</Title>
      <Main>{children}</Main>
    </PageFrame>
  );
}
