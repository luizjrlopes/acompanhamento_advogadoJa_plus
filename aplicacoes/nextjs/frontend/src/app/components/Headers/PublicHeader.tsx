'use client';
import styled from 'styled-components';import Brand from './Brand';
const Header=styled.header`background:#10233f;color:white;min-height:64px;display:flex;align-items:center;justify-content:center;padding:16px;`;
export default function PublicHeader(){return <Header><Brand/></Header>;}
