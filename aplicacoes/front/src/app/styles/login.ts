import { createGlobalStyle } from 'styled-components';
export const ScreenStyle = createGlobalStyle`
a { color: inherit;
  text-decoration: none; }
button,
input { font: inherit; }
.mark { display: grid;
  width: 76px;
  height: 76px;
  margin: auto;
  place-items: center;
  border-radius: 24px;
  background: var(--primary);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.18); }
.mark img { width: 54%;
  height: 54%;
  object-fit: contain; }
.button { display: grid;
  width: 100%;
  min-height: 54px;
  place-items: center;
  border: 0;
  border-radius: 13px;
  padding: 14px 18px;
  background: var(--primary);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer; }
.login { min-height: 100dvh;
  background: var(--page); }
.login__shell { width: min(100%, 520px);
  margin: auto;
  padding: 28px 20px 48px; }
.login__brand { margin: 8px 0 24px;
  text-align: center; }
.login__brand .mark { width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  border-radius: 21px; }
.login h1 { margin: 0;
  color: var(--primary);
  font-size: 27px; }
.login__brand p { margin: 8px 0 0;
  color: var(--muted);
  font-size: 14px; }
.card { padding: 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fff; }
.field { position: relative;
  margin-bottom: 14px; }
.field input { width: 100%;
  min-height: 57px;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 22px 14px 9px;
  outline: 0; }
.field label { position: absolute;
  top: 8px;
  left: 14px;
  color: var(--primary);
  font-size: 10px;
  font-weight: 800; }
.help { display: inline-block;
  margin: 2px 0 14px;
  color: var(--primary);
  font-size: 13px;
  font-weight: 800; }
.divider { display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 12px;
  color: var(--muted);
  font-size: 12px; }
.divider::before,
.divider::after { height: 1px;
  flex: 1;
  background: var(--line);
  content: ""; }
.secondary { width: 100%;
  min-height: 50px;
  margin-top: 9px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
  color: var(--primary);
  font-weight: 800; }
.signup { margin: 20px 0 0;
  color: var(--muted);
  text-align: center;
  font-size: 13px; }
.signup a { color: var(--primary);
  font-weight: 800; }
.status { min-height: 20px;
  margin: 12px 0 0;
  color: var(--primary);
  text-align: center;
  font-size: 12px;
  font-weight: 700; }
@media (min-width: 700px){.login__shell{padding-top: 54px;}.card{padding: 28px;
    box-shadow: 0 12px 36px rgba(16, 35, 63, 0.14);}}
.link-button { border: 0;
  padding: 0;
  background: transparent;
  color: var(--primary);
  font-weight: 800;
  cursor: pointer; }

html,body { min-height:100%; }
#screen-root,.screen-runtime,[data-screen-root] { min-height:100dvh }
[data-studio-toolbar] { display:flex!important }
:host { display: block;
  width: 100%;
  color: var(--text, #172033);
  font-family: "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif; }
*, *::before, *::after { box-sizing: border-box; }
button, input, select, textarea { font: inherit; }
button { -webkit-tap-highlight-color: transparent; }
a { color: inherit; text-decoration: none; }
[hidden] { display: none !important; }
button { cursor:pointer }
button:disabled { opacity:.55;cursor:not-allowed }


.plus { color:#d6ac60;font-style:italic }


.button:focus-visible,a:focus-visible { outline:3px solid #b88932;outline-offset:3px }
.auth-text { display:contents }
`;
