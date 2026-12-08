import { createGlobalStyle } from 'styled-components';
export const ScreenStyle = createGlobalStyle`
button,
input { font: inherit; }
.eyebrow { margin: 0 0 10px;
  color: var(--gold);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase; }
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
.registration { min-height: 100dvh;
  background: var(--page); }
.registration__shell { width: min(100%, 620px);
  margin: 0 auto;
  padding: 24px 18px 48px; }
.registration__intro h1,
.registration--success h1 { margin: 0;
  color: var(--primary);
  font-size: clamp(25px, 7vw, 34px);
  line-height: 1.12;
  letter-spacing: -0.025em; }
.registration__intro > p:not(.eyebrow),
.registration--success > .registration__shell > p:not(.eyebrow):not(.form-status) { margin: 10px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.58; }
.form-note { display: flex;
  gap: 8px;
  margin: 16px 0 0;
  border-radius: 12px;
  padding: 12px 13px;
  background: #f3f6fa;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5; }
.form-note strong { flex: 0 0 auto;
  color: var(--primary); }
.form-status { min-height: 18px;
  margin: 10px 0 0;
  color: #9b2c2c;
  text-align: center;
  font-size: 11px;
  font-weight: 700; }
.registration--success .success-shell { min-height: calc(100dvh - 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 36px;
  padding-bottom: 60px;
  text-align: center; }
.success-mark { display: grid;
  width: 74px;
  height: 74px;
  margin: 0 auto 18px;
  place-items: center;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 34px;
  font-weight: 800;
  box-shadow: 0 12px 28px rgba(16, 35, 63, .18); }
.registration--success .form-note { margin: 24px 0 18px;
  text-align: left; }
@media (min-width: 700px){.registration__shell{padding-top: 38px;
    padding-bottom: 64px;}}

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
[hidden] { display: none !important; }
button { cursor:pointer }
button:disabled { opacity:.55;cursor:not-allowed }


.plus { color:#d6ac60;font-style:italic }
.registration { min-height:calc(100dvh - 64px) }


.button:focus-visible,a:focus-visible { outline:3px solid #b88932;outline-offset:3px }
.auth-text { display:contents }
`;
