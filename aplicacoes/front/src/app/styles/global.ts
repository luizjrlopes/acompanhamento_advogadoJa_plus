import {createGlobalStyle} from 'styled-components';
export const GlobalStyle=createGlobalStyle` :root{--primary:${p=>p.theme.primary};--primary-soft:${p=>p.theme.primarySoft};--gold:${p=>p.theme.gold};--page:${p=>p.theme.page};--surface:${p=>p.theme.surface};--line:${p=>p.theme.line};--text:${p=>p.theme.text};--muted:${p=>p.theme.muted};font-family:"Plus Jakarta Sans","Segoe UI",Arial,sans-serif;} *{box-sizing:border-box;} html,body{margin:0;min-height:100%;} body{min-width:320px;min-height:100dvh;background:var(--page);color:var(--text);}
  .auth-root {
    min-height: 100dvh;
    background: var(--page);
    color: var(--text);
    font-family: Arial, sans-serif;
  }
  button:disabled{cursor:not-allowed;} .aj-screen-status{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);width:min(90%,500px);padding:12px;background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:10px;text-align:center;z-index:90;box-shadow:0 4px 16px #0002;}`;
