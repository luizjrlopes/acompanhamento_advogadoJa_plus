'use client';

import styled from 'styled-components';
import {Button,Card,Content,Input,Secondary} from './forms';

/** Main secundária: a Home e as telas de entrada continuam com a composição própria. */
export const PostHomeContent=styled(Content)`
  align-content:start;
  gap:24px;

  > p, > small {color:var(--muted);font-size:14px;line-height:1.5;}
  > h2 {font-size:20px;line-height:1.3;}

  > ${Card} {
    box-shadow:0 3px 12px #10233f08;
    > h2 {font-size:20px;line-height:1.3;letter-spacing:-.015em;}
    > h3 {font-size:16px;line-height:1.35;}
    > p {font-size:14px;line-height:1.5;}
    > small {color:var(--muted);font-size:12px;line-height:1.45;}
  }

  @media (max-width:599px) {gap:18px;}
`;

export const PageTabs=styled.div`
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  min-width:0;
  > ${Secondary} {
    min-height:40px;
    padding:9px 14px;
    border-color:var(--border);
    border-radius:10px;
    color:var(--navy);
    background:var(--surface);
    font-size:13px;
    &[aria-pressed='true'] {background:var(--navy);border-color:var(--navy);color:#fff;}
  }
  @media (max-width:480px) {> ${Secondary} {flex:1 1 auto;}}
`;

export const PageActions=styled.div`
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:10px;
  min-width:0;
  > ${Button}, > ${Secondary} {width:auto;min-width:0;}
  @media (max-width:480px) {> ${Button}, > ${Secondary} {flex:1 1 100%;}}
`;

export const TimeFields=styled.div`
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:10px;
  min-width:0;
  > ${Input} {min-width:0;width:100%;}
`;
