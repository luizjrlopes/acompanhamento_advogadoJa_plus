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
.registration__intro { margin: 2px 2px 18px; }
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
.progress { height: 5px;
  margin: 0 2px 18px;
  overflow: hidden;
  border-radius: 999px;
  background: #dce4ed; }
.progress span { display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--gold); }
.form-card { padding: 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface); }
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
.form-actions { display: grid;
  grid-template-columns: minmax(96px, .7fr) 1.3fr;
  gap: 10px;
  margin-top: 20px; }
.secondary-action { min-height: 54px;
  border: 1px solid var(--line);
  border-radius: 13px;
  padding: 14px 16px;
  background: #fff;
  color: var(--primary);
  font-weight: 800;
  cursor: pointer; }
.form-status { min-height: 18px;
  margin: 10px 0 0;
  color: #9b2c2c;
  text-align: center;
  font-size: 11px;
  font-weight: 700; }
.legal-links { display: grid;
  gap: 8px;
  margin-bottom: 14px; }
.legal-link { display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 13px 14px;
  background: #fff;
  color: var(--primary);
  text-align: left;
  cursor: pointer; }
.legal-link strong,
.legal-link small { display: block; }
.legal-link small { margin-top: 3px;
  color: var(--muted);
  font-size: 10px;
  font-weight: 500; }
.legal-link b { font-size: 22px;
  font-weight: 500; }
.check-row { display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: start;
  color: var(--text);
  font-size: 12px;
  line-height: 1.5;
  cursor: pointer; }
.check-row input { width: 18px;
  height: 18px;
  margin: 1px 0 0;
  accent-color: var(--primary); }
@media (min-width: 700px){.registration__shell{padding-top: 38px;
    padding-bottom: 64px;}.form-card{padding: 26px;
    box-shadow: 0 12px 36px rgba(16, 35, 63, 0.10);}}
.form-card textarea { width:100%; min-height:118px; resize:vertical; border:1px solid var(--line); border-radius:12px; padding:24px 14px 12px; background:#fff; color:var(--text); font:inherit; line-height:1.5; outline:0; }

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
