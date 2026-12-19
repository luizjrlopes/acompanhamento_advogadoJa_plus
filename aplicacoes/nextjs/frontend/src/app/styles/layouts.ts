'use client';
import styled from 'styled-components';
import {Button,Card,Content,Frame} from './forms';
export const EntryFrame = styled(Frame)`
  > header { justify-content: flex-start; padding: 10px var(--entry-gutter); }
  > h1 {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 9px var(--entry-gutter);
    font-size: var(--entry-title-size);
    line-height: var(--entry-title-line);
    text-align: start;
  }
`;

export const EntryContent = styled(Content)`
  width: 100%;
  max-width: var(--entry-width);
  grid-template-columns: minmax(0, 1fr);
  padding: var(--entry-top) var(--entry-gutter) var(--section-gap);
  overflow-wrap: anywhere;

  > ${Card} {
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    padding: var(--entry-card-padding);
    border-radius: var(--radius-entry-card);
  }
  form, label, input, select { min-width: 0; max-width: 100%; }
  h2 { font-size: var(--entry-heading-size); line-height: 1.2; }
  ${Button} { min-height: var(--entry-control-height); border-radius: var(--radius-entry-control); font-size: 14px; font-weight: 800; }

  @media (min-width: 700px) {
    padding-top: var(--entry-top-large);
    > ${Card} { padding: var(--entry-card-padding-large); }
  }
`;


export const EntryIntro = styled.div`
  display: grid;align-content: start;font-size: var(--entry-heading-size);line-height: 1.2;min-height: 2lh;gap: 8px;
  p { color: var(--muted);font-size:14px;line-height:21px; }
`;
export const EntryActions = styled.div`display:grid;gap:var(--entry-actions-gap);@media(min-width:480px){grid-template-columns:repeat(2,minmax(0,1fr));}`;
