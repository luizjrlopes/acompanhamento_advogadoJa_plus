'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AppHeader from '@/app/components/Headers/AppHeader';
import { ScreenStyle } from '@/app/styles/area-cliente/shared';
import Loading from '@/app/Loading';
import { useStore } from '@/app/store/Context';
import { hasProfile } from '@/app/_types/usuarios';
import { logout } from '@/app/auth/usuarios';
import * as A from '@/app/auth/jornadas';
import { apiError } from '@/app/services/api';
import {
  rota,
  titulos,
  barrasDeTitulo,
  type Perfil,
} from '@/app/lib/jornadas/rotas';
import { menus, type ItemMenu } from '@/app/lib/jornadas/menu';
type State = {
  account: A.AccountContext | null;
  notifications: A.LawNotification[];
  refresh: () => Promise<void>;
  error: string;
  busy: boolean;
  run: <T>(fn: () => Promise<T>) => Promise<T | null>;
};
const Context = createContext<State | null>(null);
export function AccountProvider({
  perfil,
  children,
}: {
  perfil: Perfil;
  children: ReactNode;
}) {
  const [account, setAccount] = useState<A.AccountContext | null>(null),
    [notifications, setNotifications] = useState<A.LawNotification[]>([]),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const lock = useRef(false),
    loading = useRef<Promise<void> | null>(null);
  const refresh = useCallback(async () => {
    if (loading.current) await loading.current;
    const pending = (async () => {
      try {
        const [a, n] = await Promise.all([A.context(), A.notifications()]);
        setAccount(a);
        setNotifications(n);
        setError('');
      } catch (e) {
        setError(apiError(e));
      }
    })();
    loading.current = pending;
    await pending;
    if (loading.current === pending) loading.current = null;
  }, []);
  useEffect(() => {
    void refresh();
    const t = window.setInterval(() => {
      if (!lock.current) void refresh();
    }, 3500);
    const f = () => void refresh();
    window.addEventListener('focus', f);
    return () => {
      clearInterval(t);
      window.removeEventListener('focus', f);
    };
  }, [refresh]);
  async function run<T>(fn: () => Promise<T>) {
    if (lock.current) return null;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      const r = await fn();
      await refresh();
      return r;
    } catch (e) {
      setError(apiError(e));
      return null;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <Context.Provider
      value={{ account, notifications, refresh, error, busy, run }}
    >
      {children}
    </Context.Provider>
  );
}
export function useAccount() {
  const c = useContext(Context);
  if (!c) throw Error('Conta indisponível');
  return c;
}
export const hasStudent = (a: A.AccountContext | null) =>
  !!a?.entitlements.includes('estudante.cursos');
export const hasAI = (a: A.AccountContext | null) =>
  !!a?.entitlements.includes('jurisprudencia');
export function AccountDrawer({
  perfil,
  close,
}: {
  perfil: Perfil;
  close: () => void;
}) {
  const router = useRouter(),
    path = usePathname().replace(/\/$/, ''),
    store = useStore(),
    { account: a, run } = useAccount();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const panel = useRef<HTMLDivElement>(null);
  const name = a?.profile.name || store.user?.name || 'Minha conta';
  const valid = a?.oab?.status === 'approved';
  const hasClient=!!a?.profiles?.cliente?.complete, hasLawyer=!!a?.profiles?.advogado?.complete;
  const group=(label:string)=><div style={{padding:'12px 20px 6px',fontSize:10,color:'#b8c8e8',fontWeight:800}}>{label}</div>;
  const routeFor=(id:string,owner:Perfil=perfil)=>rota(owner,id);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const b = Array.from(
          panel.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled])',
          ) || [],
        );
        if (
          e.shiftKey &&
          (document.activeElement === b[0] ||
            document.activeElement === panel.current)
        ) {
          e.preventDefault();
          b.at(-1)?.focus();
        } else if (!e.shiftKey && document.activeElement === b.at(-1)) {
          e.preventDefault();
          b[0]?.focus();
        }
      }
    }
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      previous?.focus();
    };
  }, [close]);
  const go = (id: string,owner:Perfil=perfil) => {
    close();
    router.push(routeFor(id,owner));
  };
  const item = (i: ItemMenu,owner:Perfil=perfil) => (
    <button
      key={i.id}
      aria-current={path === routeFor(i.id,owner) ? 'page' : undefined}
      onClick={() => go(i.id,owner)}
    >
      {i.icon && <img src={i.icon} alt="" width={20} height={20} />}
      <strong>{i.label}</strong>
    </button>
  );
  const macro = (id: string, label: string, items: ItemMenu[]) => (
    <div key={id}>
      <button
        aria-expanded={!!open[id]}
        onClick={() => setOpen((x) => ({ ...x, [id]: !x[id] }))}
      >
        {items[0]?.icon && (
          <img src={items[0].icon} alt="" width={20} height={20} />
        )}
        <strong>{label}</strong>
        <span>{open[id] ? '⌄' : '›'}</span>
      </button>
      {open[id] && (
        <div style={{ paddingLeft: 18, borderLeft: '2px solid #ffffff30' }}>
          {items.map(i=>item(i,id==='office'?'advogado':perfil))}
        </div>
      )}
    </div>
  );
  return (
    <aside className="aj-layout-drawer">
      <button
        className="aj-layout-backdrop"
        aria-label="Fechar menu"
        tabIndex={-1}
        onClick={close}
      />
      <div
        className="aj-layout-panel"
        style={{ background: '#394675' }}
        role="dialog"
        aria-modal="true"
        aria-label={'Menu ' + perfil}
        tabIndex={-1}
        ref={panel}
      >
        <div className="aj-layout-identity">
          <div className="aj-layout-avatar">
            {name
              .split(/\s+/)
              .slice(0, 2)
              .map((s) => s[0])
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <strong>{name}</strong>
            <small>MINHA CONTA</small>
          </div>
        </div>
        {hasLawyer && valid && (
          <button
            style={{
              margin: '0 15px 12px',
              padding: 12,
              border: 0,
              borderRadius: 10,
              textAlign: 'left',
              color: '#10233f',
            }}
            onClick={() => void run(() => A.setOnline(!a?.online))}
            aria-pressed={!!a?.online}
          >
            <strong>{a?.online ? '🟢 Online' : '⚪ Offline'}</strong>
            <br />
            <small>
              {a?.online
                ? 'Recebendo novas solicitações'
                : 'Pausado para novas solicitações'}
            </small>
          </button>
        )}
        <nav className="drawer-nav">
          {hasClient && <>{group('ÁREA CLIENTE')}{menus.clientItems.filter(i=>i.id!=='client_settings').map(i=>item(i,'cliente'))}</>}
          {hasLawyer && <>{group('ÁREA PROFISSIONAL')}{menus[valid?'lawyerItems':'restrictedItems'].filter(i=>i.id!=='lawyer_configuracoes').map(i=>item(i,'advogado'))}
            {valid&&!!a?.offices.length&&<div style={{paddingLeft:12}}>{group('ESCRITÓRIO')}{menus.officeItems.map(i=>item(i,'advogado'))}</div>}
            {hasAI(a)&&menus.aiItems.map(i=>item(i,'advogado'))}
          </>}
          {hasStudent(a)&&<>{group('ÁREA ESTUDANTE')}{menus.studentItems.map(i=>item(i))}</>}
          {group('CONFIGURAÇÕES')}
          {menus.accountSettings.map(i=>item(i))}
          {hasClient&&item({...menus.clientSettings[0]!,label:'Configurações Cliente'},'cliente')}
          {hasLawyer&&item({...menus.lawyerSettings[0]!,label:'Configurações Advogado'},'advogado')}
        </nav>
        <div className="aj-layout-footer">
          <div className="aj-layout-footer-row">
            <button onClick={() => go('exit_confirm')}>Sair</button>
            <small>Versão: 1.0.55</small>
          </div>
          <button
            className="aj-layout-emergency"
            onClick={() => {
              close();
              alert('Em caso de emergência, ligue 190.');
            }}
          >
            Disque 190
          </button>
        </div>
      </div>
    </aside>
  );
}
export function AccountLayout({
  perfil,
  children,
  clientNotifications,
  clientError,
  clientReady = true,
}: {
  perfil: Perfil;
  children: ReactNode;
  clientNotifications?: number;
  clientError?: ReactNode;
  clientReady?: boolean;
}) {
  const path = usePathname().replace(/\/$/, ''),
    router = useRouter(),
    { account: a, notifications, error, busy, refresh } = useAccount();
  const [menu, setMenu] = useState(false);
  const close = useCallback(() => setMenu(false), []);
  const scroll = useRef<HTMLDivElement>(null);
  const onboarding = path.includes('/onboarding/'),
    role = perfil === 'cliente' ? 'Cliente' : 'Advogado';
  const areaLabel=path.includes('/estudante/')?'Estudante':role;
  const completed=a?.profiles?.[perfil]?.complete??a?.onboardingComplete;
  const firstIncomplete=()=>{const steps=a?.profiles?.[perfil]?.steps||[];const order=perfil==='cliente'?['client_onboarding_location','client_contact_preferences','client_onboarding_complete']:['lawyer_academic','lawyer_professional','lawyer_oab','lawyer_areas','lawyer_public','lawyer_availability','office_intent','lawyer_review','lawyer_onboarding_complete'];return order.find(k=>!steps.includes(k))||order[0];};
  const title =
    path.endsWith('/home') &&
    !path.includes('/estudante/') &&
    !path.includes('/escritorio/')
      ? 'Início'
      : barrasDeTitulo[path] || titulos[path] || role;
  useEffect(() => {
    close();
    scroll.current?.scrollTo(0, 0);
  }, [path, close]);
  useEffect(() => {
    if (a && !completed && !onboarding)
      router.replace(
        rota(
          perfil,
          firstIncomplete(),
        ),
      );
  }, [a, completed, onboarding, perfil, router]);
  return (
    <>
      <ScreenStyle />
      <div className="aj-client-runtime">
        <div className="screen-app">
          <div className="screen-header">
            <AppHeader
              {...(onboarding
                ? { variant: 'board' as const, profile: role, title }
                : {
                    variant: 'home' as const,
                    profile: areaLabel,
                    title,
                    notifications:
                      clientNotifications ??
                      notifications.filter((n) => !n.read).length,
                    onMenu: () => setMenu(true),
                    onNotifications: () =>
                      router.push(rota(perfil, 'notifications')),
                  })}
            />
          </div>
          <div
            className="screen-scroll"
            ref={scroll}
            style={{ height: 'auto', flex: 1, minHeight: 0 }}
          >
            {a && (completed || onboarding) && clientReady ? (
              children
            ) : error ? (
              <main className="ajc-main">
                <p role="alert">{error}</p>
                <button className="ajc-btn" onClick={() => void refresh()}>
                  Tentar novamente
                </button>
              </main>
            ) : (
              <Loading />
            )}
            {error && a && (
              <div className="ajc-main" role="alert">
                {error}
              </div>
            )}
            {clientError}
          </div>
          <div className="screen-layer">
            {menu && !onboarding && (
              <AccountDrawer perfil={perfil} close={close} />
            )}
          </div>
        </div>
        {busy && <Loading />}
        <style jsx global>{`
          .screen-app {
            display: flex;
            flex-direction: column;
          }
          .screen-header {
            flex-shrink: 0;
          }
          .aj-layout-panel .drawer-nav button[aria-current='page'] {
            background: #ffffff20;
          }
          .ajx-form {
            display: grid;
            gap: 12px;
          }
          .ajx-form label {
            display: grid;
            gap: 5px;
            font-size: 12px;
            font-weight: 700;
            color: #10233f;
          }
          .ajx-form input:not([type='checkbox']),
          .ajx-form select,
          .ajx-form textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #dbe3ee;
            border-radius: 12px;
            background: white;
            min-height: 48px;
            color: #172033;
          }
          .ajx-form textarea {
            min-height: 95px;
          }
          .ajx-form label.ajx-check {
            display: flex;
            align-items: center;
            gap: 10px;
            min-height: 36px;
          }
          .ajx-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 9px;
            margin-top: 12px;
          }
          .ajx-actions button {
            flex: 1;
          }
          .ajx-paper {
            background: #fff;
            border: 1px solid #dbe3ee;
            padding: 24px;
            border-radius: 4px;
          }
          .ajx-paper p {
            font:
              15px/1.8 Georgia,
              serif;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
          }
          .ajx-progress {
            height: 5px;
            border-radius: 99px;
            background: #dce4ed;
            margin: 12px 0;
          }
          .ajx-progress div {
            height: 100%;
            background: #b88932;
            border-radius: 99px;
          }
          .ajx-main .ajc-primary,
          .ajx-main .ajc-btn {
            min-height: 48px;
          }
          .ajx-main .ajc-card {
            padding: 18px;
          }
          .ajx-main .ajc-muted {
            margin-bottom: 12px;
          }
          .ajx-main button {
            white-space: normal;
          }
          .ajx-title {
            font-size: 24px;
            color: #10233f;
            margin: 8px 0;
          }
          .ajx-kicker {
            color: #b88932;
            font-weight: 800;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
          }
          .ajx-nav {
            display: grid;
            gap: 8px;
          }
          .ajx-nav button {
            text-align: left;
          }
          .ajx-row {
            display: flex;
            gap: 10px;
            align-items: center;
            justify-content: space-between;
          }
          .ajx-badge {
            display: inline-block;
            background: #eef3f8;
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 700;
            color: #10233f;
          }
          @media print {
            .screen-header,
            .screen-layer,
            .ajx-actions,
            .ajx-nav {
              display: none !important;
            }
            .screen-app,
            .screen-scroll,
            .aj-client-runtime {
              height: auto !important;
              overflow: visible !important;
            }
            .ajx-paper {
              border: 0;
              padding: 0;
            }
          }
        `}</style>
      </div>
    </>
  );
}
