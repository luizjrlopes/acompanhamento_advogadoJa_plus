'use client';
import styled from 'styled-components';
import {Button,Card,Secondary} from './forms';

export const LegalCard=styled(Card)`
  gap:0;
  padding:18px;
  border-color:#dbe3ee;
  border-radius:18px;
  align-content:start;
  @media(min-width:700px){padding:24px;}
`;
export const DocumentList=styled.div`display:grid;gap:8px;margin-bottom:14px;`;
export const DocumentLink=styled.button`
  width:100%;min-height:60px;display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:10px 14px;border:1px solid #dbe3ee;border-radius:12px;background:#fff;color:#10233f;
  text-align:left;cursor:pointer;
  > span:last-child{font-size:22px;line-height:1;}
  &:hover{border-color:#aebed1;background:#f8fafc;}
  &:focus-visible{outline:2px solid #2364a7;outline-offset:2px;}
`;
export const DocumentText=styled.span`display:block;font-size:16px;font-weight:700;line-height:1.2;`;
export const DocumentHint=styled.span`display:block;margin-top:3px;font-size:10px;font-weight:500;color:#667085;`;
export const ConsentList=styled.div`display:grid;gap:4px;`;
export const ConsentCheck=styled.label`
  display:grid;grid-template-columns:18px minmax(0,1fr);align-items:start;gap:10px;
  min-height:18px;color:#172033;font-size:12px;line-height:18px;cursor:pointer;
  input{width:14px;height:14px;margin:2px 0 0 2px;accent-color:#10233f;}
  input:disabled{cursor:default;}
`;
export const LegalActions=styled.div`
  display:grid;gap:10px;margin-top:20px;
  ${Button},${Secondary}{width:100%;min-height:54px;border-radius:12px;font-size:14px;font-weight:800;}
  ${Secondary}{border-color:#dbe3ee;}
  @media(min-width:480px){grid-template-columns:repeat(2,minmax(0,1fr));}
`;
export const LegalReading=styled.div`display:grid;gap:12px;min-width:0;`;
export const ReadingBack=styled(Secondary)`
  &&{justify-self:start;width:38px;min-width:38px;min-height:38px;height:38px;padding:0;
  border-color:#dbe3ee;border-radius:10px;background:#fff;color:#1a5286;font-size:22px;font-weight:700;}
`;
export const LegalArticle=styled.article`
  display:grid;gap:14px;min-width:0;padding:20px;border:1px solid #dbe3ee;border-radius:14px;
  background:#fff;color:#17243a;
  h2{margin:0;color:#10233f;font-size:24px;font-weight:750;line-height:30px;}
  h3{margin:0;color:#10233f;font-size:16px;font-weight:700;line-height:23px;}
  p{margin:0;font-size:15px;line-height:23px;overflow-wrap:break-word;}
  .legal-profile{color:#36516e;font-size:13px;font-weight:650;}
  .legal-notice{padding:12px;border-radius:8px;background:#edf3fa;color:#263d58;font-size:14px;line-height:21px;}
  @media(max-width:390px){padding:18px;}
`;
