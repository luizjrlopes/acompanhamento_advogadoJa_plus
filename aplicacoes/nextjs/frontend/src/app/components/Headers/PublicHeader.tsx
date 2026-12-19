'use client';
import styled from 'styled-components';import Brand from './Brand';
const Header=styled.header`background:var(--navy);color:var(--surface);min-height:var(--header-height);display:flex;align-items:center;justify-content:center;padding:16px;`;
export default function PublicHeader(){return <Header><Brand/></Header>;}
