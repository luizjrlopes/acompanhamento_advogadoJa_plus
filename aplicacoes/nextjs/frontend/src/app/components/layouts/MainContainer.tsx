'use client';
import type {ReactNode,CSSProperties} from 'react';
import {Content,Title} from '../../styles/forms';
import {EntryContent} from '../../styles/layouts';
import {PostHomeContent} from '../../styles/post-home';
export type MainVariant='form'|'detail'|'list'|'dashboard'|'confirmation'|'reading'|'welcome'|'splash';
export type MainAppearance='standard'|'entry';
const widths:Record<MainVariant,string>={form:'640px',detail:'800px',list:'960px',dashboard:'1120px',confirmation:'640px',reading:'800px',welcome:'1120px',splash:'640px'};
export default function MainContainer({title,variant='form',appearance='standard',postHome=false,children}:{title:string;variant?:MainVariant;appearance?:MainAppearance;postHome?:boolean;children:ReactNode}){const Main=appearance==='entry'?EntryContent:postHome?PostHomeContent:Content;return <><Title>{title}</Title><Main style={{'--main-width':widths[variant]} as CSSProperties}>{children}</Main></>}
