'use client';
import type {ReactNode} from 'react';
import PublicHeader from './Headers/PublicHeader';
import {Frame} from '../styles/forms';
import MainContainer,{type MainVariant} from './layouts/MainContainer';
import {EntryFrame,EntryIntro,EntryActions} from '../styles/layouts';

export {EntryIntro,EntryActions};

type PublicPageProps = {
  title: string;
  children: ReactNode;
  compactHeader?: boolean;
  layoutB?: boolean;
  variant?: MainVariant;
};

export default function PublicPage({title, children, compactHeader, layoutB,variant='form'}: PublicPageProps) {
  const PageFrame = compactHeader ? EntryFrame : Frame;
  return (
    <PageFrame>
      <PublicHeader />
      <MainContainer title={title} variant={variant} appearance={layoutB?'entry':'standard'}>{children}</MainContainer>
    </PageFrame>
  );
}
