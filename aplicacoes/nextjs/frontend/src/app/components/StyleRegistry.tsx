'use client';
import {useState,type ReactNode} from 'react';import {useServerInsertedHTML} from 'next/navigation';import {ServerStyleSheet,StyleSheetManager} from 'styled-components';
export default function StyleRegistry({children}:{children:ReactNode}){const [sheet]=useState(()=>new ServerStyleSheet());useServerInsertedHTML(()=>{const elements=sheet.getStyleElement();sheet.instance.clearTag();return <>{elements}</>;});if(typeof window!=='undefined')return <>{children}</>;return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;}
