'use client';
import styled from 'styled-components';
import Link from 'next/link';

export const EducationHero=styled.section`
  position:relative;overflow:hidden;display:grid;gap:18px;padding:clamp(24px,4vw,40px);
  border-radius:20px;background:linear-gradient(125deg,#10233f 0%,#243e69 100%);color:#fff;
  box-shadow:0 14px 34px #10233f18;
  &::after{content:'';position:absolute;right:-75px;top:-125px;width:300px;height:300px;border:1px solid #ffffff30;border-radius:50%;box-shadow:0 0 0 55px #ffffff0a,0 0 0 110px #ffffff08;pointer-events:none}
  >*{position:relative;z-index:1}
  h2{font-size:clamp(25px,3.4vw,38px);line-height:1.14;letter-spacing:-.035em;max-width:650px}
  p{color:#e2e9f3;line-height:1.6;max-width:640px}
`;
export const EducationEyebrow=styled.span`
  width:max-content;max-width:100%;padding:7px 11px;border-radius:999px;background:#d9b65b25;
  color:#f2d892;font-size:11px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;
`;
export const EducationActions=styled.div`display:flex;flex-wrap:wrap;gap:10px;align-items:center;`;
export const EducationLink=styled(Link)`
  display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:11px 17px;
  border-radius:10px;background:var(--gold);color:var(--navy);text-decoration:none;font-size:14px;font-weight:800;
  &:hover{filter:brightness(1.05)}
`;
export const EducationOutline=styled(EducationLink)`background:transparent;color:#fff;border:1px solid #ffffff75;`;
export const EducationSection=styled.section`display:grid;gap:16px;min-width:0;`;
export const EducationSectionHead=styled.div`
  display:grid;gap:5px;
  h2{font-size:20px;letter-spacing:-.02em}
  p{font-size:14px;color:var(--muted);line-height:1.5}
`;
export const CourseGrid=styled.div`display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,275px),1fr));gap:16px;`;
export const CourseCard=styled.article`
  display:flex;flex-direction:column;gap:14px;min-width:0;padding:22px;border-radius:16px;
  border:1px solid var(--border);background:var(--surface);box-shadow:0 4px 16px #10233f09;
  h3{font-size:18px;line-height:1.35;letter-spacing:-.02em}
  p{color:var(--muted);font-size:14px;line-height:1.55;flex:1}
`;
export const CourseTag=styled.span`
  width:max-content;max-width:100%;padding:6px 9px;border-radius:7px;background:#f8f1df;
  color:#71551e;font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;
`;
export const CourseCardLink=styled(Link)`
  display:inline-flex;align-items:center;gap:6px;align-self:flex-start;color:var(--navy);
  font-size:14px;font-weight:800;text-decoration:none;border-bottom:2px solid var(--gold);padding-bottom:3px;
  &:hover{color:#284d80}
`;
export const EducationPanel=styled.section`
  display:grid;gap:14px;padding:clamp(20px,3vw,30px);border-radius:16px;
  border:1px solid var(--border);background:var(--surface);
  h2{font-size:clamp(22px,3vw,30px);line-height:1.25;letter-spacing:-.03em}
  h3{font-size:17px}
  p{color:var(--muted);line-height:1.6}
`;
export const HandoffPanel=styled(EducationPanel)`border-color:#d8c791;background:linear-gradient(145deg,#fffdfa,#fff);`;
export const EducationDivider=styled.hr`width:100%;border:0;border-top:1px solid var(--border);margin:4px 0;`;
export const EducationButton=styled.button`
  width:max-content;max-width:100%;min-height:46px;padding:10px 18px;border:0;border-radius:10px;
  background:var(--navy);color:#fff;font-weight:800;
`;
export const ExternalLink=styled.a`
  display:inline-flex;align-items:center;justify-content:center;width:max-content;max-width:100%;
  min-height:46px;padding:10px 18px;border-radius:10px;background:var(--gold);
  color:var(--navy);text-decoration:none;font-weight:800;
`;
