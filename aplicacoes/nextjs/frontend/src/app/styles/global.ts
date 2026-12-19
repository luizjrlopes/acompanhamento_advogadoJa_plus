import {createGlobalStyle} from 'styled-components';
import {theme} from './theme';
export const GlobalStyle=createGlobalStyle`
:root{
 --navy:${theme.colors.navy};--gold:${theme.colors.gold};--background:${theme.colors.background};--drawer:${theme.colors.drawer};--surface:${theme.colors.white};--font-family:${theme.font};
 --border:#dbe2eb;--input-border:#cbd5e1;--muted:#667085;--danger:#9d2525;--focus:#397ec8;--drawer-divider:#ffffff24;
 --radius-card:12px;--radius-control:8px;--radius-entry-card:18px;--radius-entry-control:12px;
 --control-height:48px;--entry-control-height:54px;--header-height:64px;--header-pad-x:16px;--header-pad-y:12px;--map-height:240px;
 --title-size:18px;--entry-heading-size:27px;--entry-title-size:13px;--entry-title-line:19px;
 --entry-width:676px;--entry-gutter:18px;--entry-top:20px;--entry-top-large:40px;--entry-card-padding:18px;--entry-card-padding-large:24px;--entry-actions-gap:12px;
 --main-x:16px;--main-y:20px;--section-gap:24px;--element-gap:12px;--card-padding:16px;
}
@media(min-width:768px){:root{--main-x:32px;--main-y:32px;--element-gap:16px;--card-padding:24px}}
*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--navy);font-family:var(--font-family)}
button,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed;opacity:.55}a{color:inherit}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--focus)}
h1,h2,h3,p{margin:0}
`;
