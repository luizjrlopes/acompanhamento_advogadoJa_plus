import {createGlobalStyle} from "styled-components";
export const ScreenStyle=createGlobalStyle`
.screen-app{position:relative;height:100%;background:var(--page);color:var(--text);font-family:"Plus Jakarta Sans","Segoe UI",Arial,sans-serif;overflow:hidden}
.screen-scroll{height:100%;overflow:auto;overscroll-behavior:contain}
.screen-header{position:sticky;top:0;z-index:10}
.screen-layer{position:absolute;inset:0;pointer-events:none}
.screen-layer>*{pointer-events:auto}
.aj-layout-titlebar{width:100%;min-height:38px;display:flex;align-items:center;padding:10px 18px;border-bottom:1px solid #dbe3ee;background:#fff;color:#10233f;font:700 13px/1.35 Inter,"Plus Jakarta Sans","Segoe UI",Arial,sans-serif}
.aj-layout-titlebar strong{font-weight:700;font-size:13px}
.aj-layout-drawer{position:absolute;inset:0;z-index:40;pointer-events:auto}
.aj-layout-drawer .aj-layout-backdrop{position:absolute;inset:0;width:100%;border:0;background:rgba(7,16,30,.60);cursor:pointer}
.aj-layout-drawer .aj-layout-panel{position:absolute;inset:0 auto 0 0;width:min(80%,360px);max-width:100%;display:flex;flex-direction:column;overflow:hidden;background:#3b4a7d;color:#fff;box-shadow:12px 0 30px #0005;font-family:Inter,"Plus Jakarta Sans","Segoe UI",Arial,sans-serif}
.aj-layout-drawer .aj-layout-identity{display:flex;align-items:center;gap:13px;padding:29px 20px 17px;flex:none}
.aj-layout-avatar{width:52px;height:52px;flex:none;display:grid;place-items:center;border:2px solid #ffffff40;border-radius:50%;background:#dbeafe;color:#1e3a8a;font-size:18px;font-weight:850}
.aj-layout-drawer .drawer-nav{display:block;min-height:0;overflow-y:auto;overflow-x:hidden;flex:1;overscroll-behavior:contain;padding-bottom:8px}
.aj-layout-drawer .drawer-nav button{width:100%;min-height:49px;display:flex;align-items:center;gap:13px;padding:12px 20px;border:0;border-bottom:1px solid #ffffff1d;background:transparent;color:#fff;text-align:left;font:500 13px Inter,"Segoe UI",Arial,sans-serif;cursor:pointer}
.aj-layout-drawer .drawer-nav button:hover{background:#ffffff15}
.aj-layout-drawer .drawer-nav svg{width:19px;height:19px;flex:none;stroke:#bcccec;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.aj-layout-drawer .drawer-nav button strong{font-weight:650;flex:1}
.aj-layout-drawer .aj-layout-footer{padding:14px 20px 23px;background:#00000019;flex:none;font-size:11px}
.aj-layout-footer-row{display:flex;justify-content:space-between;align-items:center;gap:10px}
.aj-layout-footer button{border:0;background:transparent;color:#fff;font-size:13px;padding:6px 0;cursor:pointer}
.aj-layout-footer small{font-size:10px;color:#b0c2df}
.aj-layout-emergency{width:100%;margin-top:12px;padding:10px!important;border:1px solid #ffffff80!important;border-radius:99px!important;font-weight:750!important}
.aj-layout-identity strong,.aj-layout-identity small{display:block}
.aj-layout-identity small{font-size:10px;color:#bfd4f4}
.aj-layout-panel{animation:drawer-in .17s ease-out}
@keyframes drawer-in{from{transform:translateX(-12px);opacity:.8}to{transform:none;opacity:1}}
.professional-profile-page{width:min(100%,720px);margin:0 auto;padding:12px 14px 28px;display:grid;gap:12px;color:var(--text)}
.profile-card{background:var(--surface);border:1px solid var(--line);border-radius:15px;box-shadow:0 4px 12px rgba(15,23,42,.035)}
.profile-identity{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:12px;align-items:center;padding:14px 16px}
.profile-avatar{width:48px;height:48px;border-radius:13px;background:#e7f0ff;color:var(--primary);display:grid;place-items:center;font-weight:900}
.profile-identity-copy h1{margin:0;color:var(--primary);font-size:15px}
.profile-identity-copy p{margin:5px 0 0;color:var(--muted);font-size:11px;line-height:1.4}
.profile-info{padding:8px 16px}
.profile-info-row{display:grid;grid-template-columns:140px minmax(0,1fr);gap:14px;padding:11px 0;border-bottom:1px solid #edf1f5}
.profile-info-row:last-child{border-bottom:0}
.profile-info-row span{color:var(--muted);font-size:11px}
.profile-info-row strong{color:var(--primary);font-size:11px;text-align:right;line-height:1.45}
.contact-state-card{padding:14px 16px;display:grid;gap:12px}
.contact-state-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.contact-state-head h3{margin:0;color:var(--primary);font-size:13px}
.contact-state-head p{margin:4px 0 0;color:var(--muted);font-size:10px;line-height:1.45}
.contact-status{white-space:nowrap;padding:6px 9px;border-radius:999px;font-size:9px;font-weight:900}
.status-none{background:#edf4ff;color:var(--primary)}
.status-pending{background:#fff7e8;color:#b76e00}
.status-accepted{background:#ecfdf3;color:#087a4b}
.status-closed{background:#f2f4f7;color:#475467}
.contact-actions{display:grid;gap:8px}
.profile-button{min-height:48px;border-radius:12px;padding:11px 14px;font-weight:900;font-size:11px;cursor:pointer}
.profile-button.primary{border:0;background:var(--primary);color:#fff}
.profile-button.secondary{border:1px solid var(--line);background:#fff;color:var(--primary)}
.profile-button.warning{border:1px solid #f2ca84;background:#fffaf1;color:#8d5700}
.profile-button.whatsapp{border:0;background:#20c96b;color:#fff}
.profile-button.call{border:0;background:#2f6fcb;color:#fff}
.profile-button[disabled]{opacity:.55;cursor:not-allowed}
.contact-note{display:flex;gap:8px;align-items:flex-start;padding:9px 10px;border-radius:10px;background:#f8fafc;color:var(--muted)}
.contact-note>span{width:6px;height:6px;border-radius:50%;background:#94a3b8;margin-top:4px;flex:0 0 auto}
.contact-note p{margin:0;font-size:9px;line-height:1.4}
.ajc-main{width:min(100%,720px);margin:auto;padding:18px 16px 32px;font-size:14px;line-height:1.45}
.ajc-main h2,.ajc-main h3,.ajc-card h3{margin:0 0 8px;color:#10233f;line-height:1.3}
.ajc-main h2{font-size:22px}
.ajc-main h3{font-size:16px}
.ajc-muted{font-size:13px;color:#667085;margin:5px 0 12px}
.ajc-card{padding:16px;margin:0 0 12px;border:1px solid #dbe3ee;border-radius:14px;background:#fff;color:#172033;overflow-wrap:anywhere}
.ajc-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #edf0f4}
.ajc-row:last-child{border-bottom:0}
.ajc-stack{display:grid;gap:9px}
.ajc-btn,.ajc-primary,.ajc-danger,.ajc-link,.ajc-chip{font:inherit;cursor:pointer;border-radius:10px;padding:11px 13px;border:1px solid #cbd5e1;background:#fff;color:#10233f;font-weight:650;text-align:left;max-width:100%}
.ajc-primary{background:#10233f;color:white;border-color:#10233f;text-align:center}
.ajc-danger{color:#a12626;border-color:#e4b7b7}
.ajc-link{display:block;width:100%;text-align:left}
.ajc-chip{padding:8px 10px;font-size:12px}
.ajc-chip[aria-pressed=true]{background:#10233f;color:white;border-color:#10233f}
.ajc-btn:disabled,.ajc-primary:disabled{opacity:.45;cursor:not-allowed}
.ajc-field{display:grid;gap:5px;margin:12px 0;font-size:13px;color:#344054;font-weight:600}
.ajc-field input,.ajc-field select,.ajc-field textarea{width:100%;border:1px solid #cbd5e1;padding:11px;border-radius:9px;background:#fff;color:#172033;font:inherit;font-weight:400;min-width:0}
.ajc-field textarea{min-height:105px;resize:vertical}
.ajc-note{background:#eef4fa;color:#284e7d;border-radius:10px;padding:12px;margin:10px 0;font-size:12px}
.ajc-badge{font-size:11px;background:#e7f0fb;color:#173c6b;padding:4px 8px;border-radius:20px;display:inline-block;white-space:normal}
.ajc-avatar{width:50px;height:50px;border-radius:50%;background:#e0eafa;color:#173c6b;display:grid;place-items:center;font-weight:800}
.ajc-wrap{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}
.ajc-faq details{padding:12px 0;border-bottom:1px solid #dbe3ee}
.ajc-faq summary{cursor:pointer;font-weight:700;color:#10233f}
.ajc-doc p{white-space:pre-wrap;line-height:1.6}
.ajc-doc h3{margin-top:18px}
.ajc-unread{border-left:4px solid #b88932}
.ajc-main .ajc-card button{margin-top:4px}
.ajc-main button:focus-visible{outline:2px solid #b88932;outline-offset:2px}
.aj-client-runtime{height:100dvh;min-height:0;position:relative}
.aj-client-preview{position:fixed;bottom:4px;right:4px;background:#fff3cd;color:#5c491e;font:10px system-ui;z-index:80;padding:3px 6px;border-radius:4px;pointer-events:none}
.aj-client-error{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);max-width:90%;background:#fff;padding:12px;border:1px solid #b88932;border-radius:8px;z-index:120;color:#172033;box-shadow:0 4px 16px #0003}
.aj-client-legal{padding:8px;background:#fff3cd;font:12px system-ui;}
.aj-client-runtime *{box-sizing:border-box}
.aj-client-runtime button,.aj-client-runtime input,.aj-client-runtime select,.aj-client-runtime textarea{font:inherit}
.aj-client-runtime button{cursor:pointer}
.aj-client-runtime button:disabled{cursor:not-allowed;opacity:.55}
.ajc-navlink{display:block;text-decoration:none;margin:7px 0}
.aj-client-runtime fieldset{border:1px solid var(--line);border-radius:10px;margin:12px 0;padding:12px}
.aj-client-runtime fieldset legend{font-weight:650}
.requests-summary{display:flex;align-items:center;justify-content:space-between;gap:12px}
.requests-total{border-radius:999px;background:#e7f0ff;color:#10233f;font-weight:800;padding:6px 12px}
.drawer-nav button[aria-current=page]{background:#ffffff20}
.aj-layout-panel:focus{outline:none}
.contact-status.status-declined{background:#fee2e2;color:#991b1b}
.contact-status.status-cancelled,.contact-status.status-reviewed{background:#e7edf4;color:#475569}
.screen-scroll{scrollbar-gutter:stable}
.aj-client-runtime .contact-state-card{margin-bottom:12px}
.ajc-main .ajc-navlink{margin:7px 0}
.aj-client-runtime button:focus-visible,.aj-client-runtime a:focus-visible{outline:2px solid #b88932;outline-offset:2px}
`;
