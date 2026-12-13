'use client';
import type {ReactNode} from 'react';import PublicHeader from './Headers/PublicHeader';import {Frame,Title,Content} from '../styles/forms';
export default function PublicPage({title,children}:{title:string;children:ReactNode}){return <Frame><PublicHeader/><Title>{title}</Title><Content>{children}</Content></Frame>;}
