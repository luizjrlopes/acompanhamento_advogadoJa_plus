import { createGlobalStyle } from 'styled-components';
export const ScreenStyle = createGlobalStyle`
button,
input { font: inherit; }
.welcome { display: flex;
  flex-direction: column;
  background: var(--surface); }
.welcome__image { min-height: 38dvh;
  overflow: hidden;
  background: #dce7f4; }
.welcome__image img { display: block;
  width: 100%;
  min-height: 38dvh;
  height: 100%;
  object-fit: cover;
  object-position: top center; }
.welcome__copy { display: flex;
  flex: 1;
  flex-direction: column;
  padding: 30px 24px 26px; }
.eyebrow { margin: 0 0 10px;
  color: var(--gold);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase; }
.welcome h1 { margin: 0;
  color: var(--primary);
  font-size: clamp(28px, 7vw, 46px);
  line-height: 1.08;
  letter-spacing: -0.035em; }
.welcome__copy > p:not(.eyebrow) { margin: 15px 0 26px;
  color: var(--muted);
  line-height: 1.6; }
.grow { flex: 1; }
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
@media (min-width: 700px){.welcome{min-height: 100dvh;
    padding: 34px;
    background: #e9eff6;}.welcome__layout{width: min(1080px, 100%);
    min-height: min(680px, calc(100dvh - 68px));
    margin: auto;
    display: grid;
    grid-template-columns: 1.08fr 0.92fr;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 12px 36px rgba(16, 35, 63, 0.14);}.welcome__image,
  .welcome__image img{min-height: 0;
    height: 100%;}.welcome__copy{padding: clamp(42px, 6vw, 76px);}}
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
.welcome__copy .plus { color:#936c26 }
.button:focus-visible,a:focus-visible { outline:3px solid #b88932;outline-offset:3px }
.auth-text { display:contents }
`;
