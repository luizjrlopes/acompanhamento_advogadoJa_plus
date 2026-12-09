'use client';
import {
  Suspense,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  rota,
  titulos,
  titulosPagina,
  type Perfil,
} from '@/app/lib/jornadas/rotas';
import specs from '@/app/lib/jornadas/telas.json';
import * as A from '@/app/auth/jornadas';
import { apiError } from '@/app/services/api';
import { useAccount, hasAI, hasStudent } from './AccountLayout';
import { useStore } from '@/app/store/Context';
import { logout } from '@/app/auth/usuarios';
import { getClientArea, runClientAction } from '@/app/auth/cliente';
import Loading from '@/app/Loading';
import { legalDocuments } from '@/app/lib/area-cliente/conteudo';
type Field = {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  options?: { label: string; value: string }[];
};
type Values = Record<string, string | boolean>;
type Spec = { title: string; description: string; fields: Field[] };
const S = specs as Record<string, Spec>;
const get = A.readDomain,
  post = A.writeDomain;
const money = (n: number) =>
  (n / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dt = (s?: string) =>
  !s
    ? '—'
    : /^\d{8}$/.test(s)
      ? s.slice(6) + '/' + s.slice(4, 6) + '/' + s.slice(0, 4)
      : new Date(s).toLocaleDateString('pt-BR');
const statuses: Record<string, string> = {
  pending: 'Pendente',
  pendente: 'Pendente',
  accepted: 'Aceita',
  aceita: 'Aceita',
  declined: 'Recusada',
  recusada: 'Recusada',
  closed: 'Encerrada',
  encerrada: 'Encerrada',
  cancelled: 'Cancelada',
  reviewed: 'Avaliada',
  active: 'Ativo',
  expired: 'Vencido',
  approved: 'Aprovado',
  pending_validation: 'Aguardando validação acadêmica',
  refunded: 'Estornado',
  needs_review: 'Correção necessária',
};
const status = (v: string) => statuses[v] || v;
function useResource<T>(load: () => Promise<T>, key: string, enabled = true) {
  const [value, setValue] = useState<T | null>(null),
    [error, setError] = useState('');
  const reload = useCallback(async () => {
    if (!enabled) return;
    try {
      setValue(await load());
      setError('');
    } catch (e) {
      setError(apiError(e));
    }
  }, [key, enabled]);
  useEffect(() => {
    setValue(null);
    void reload();
    if (!enabled) return;
    const t = window.setInterval(() => void reload(), 4000);
    return () => clearInterval(t);
  }, [reload, enabled]);
  return { value, error, reload };
}
const Card = ({ children }: { children: ReactNode }) => (
  <section className="ajc-card">{children}</section>
);
const B = ({
  children,
  action,
  secondary = false,
  disabled = false,
}: {
  children: ReactNode;
  action: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) => (
  <button
    type="button"
    className={secondary ? 'ajc-btn' : 'ajc-primary'}
    disabled={disabled}
    onClick={action}
  >
    {children}
  </button>
);
const Nav = ({ children }: { children: ReactNode }) => (
  <div className="ajx-nav">{children}</div>
);
const Empty = ({ children }: { children: ReactNode }) => (
  <Card>
    <p className="ajc-muted">{children}</p>
  </Card>
);
function Form({
  fields,
  initial = {},
  onSave,
  back,
  button = 'Salvar',
}: {
  fields: Field[];
  initial?: Values;
  onSave: (v: Values) => void;
  back?: () => void;
  button?: string;
}) {
  const [values, setValues] = useState<Values>(initial);
  const { busy } = useAccount();
  const set = (name: string, v: string | boolean) =>
    setValues((old) => ({ ...old, [name]: v }));
  return (
    <Card>
      <form
        className="ajx-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(values);
        }}
      >
        {fields.map((f, i) => (
          <label
            key={f.name}
            className={f.type === 'checkbox' ? 'ajx-check' : undefined}
          >
            {f.type === 'checkbox' ? (
              <>
                <input
                  type="checkbox"
                  checked={!!values[f.name]}
                  onChange={(e) => set(f.name, e.target.checked)}
                />
                {f.label}
              </>
            ) : (
              <>
                {f.label}
                {f.type === 'select' ? (
                  <select
                    required={f.required}
                    value={String(values[f.name] ?? '')}
                    onChange={(e) => set(f.name, e.target.value)}
                  >
                    {!f.options?.some((o) => o.value === '') && (
                      <option value="">Selecionar</option>
                    )}
                    {f.options?.map((o, i) => (
                      <option key={i} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : f.type === 'multiline' ? (
                  <textarea
                    required={f.required}
                    maxLength={1500}
                    value={String(values[f.name] ?? '')}
                    onChange={(e) => set(f.name, e.target.value)}
                  />
                ) : f.type === 'file' ? (
                  <>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      required={f.required && !values[f.name]}
                      onChange={(e) =>
                        set(f.name, e.target.files?.[0]?.name || '')
                      }
                    />
                    {values[f.name] && <small>{String(values[f.name])}</small>}
                  </>
                ) : (
                  <input
                    type={
                      ['email', 'number', 'tel', 'time', 'date'].includes(
                        f.type,
                      )
                        ? f.type
                        : 'text'
                    }
                    maxLength={500}
                    required={f.required}
                    value={String(values[f.name] ?? '')}
                    onChange={(e) => set(f.name, e.target.value)}
                  />
                )}
              </>
            )}
          </label>
        ))}
        <div className="ajx-actions">
          {back && (
            <B secondary action={back}>
              Voltar
            </B>
          )}
          <button className="ajc-primary" disabled={busy}>
            {button}
          </button>
        </div>
      </form>
    </Card>
  );
}
const f = (
  name: string,
  label: string,
  type = 'text',
  required = true,
  options?: { label: string; value: string }[],
): Field => ({ name, label, type, required, options });
const opts = (x: string[]) => x.map((v) => ({ label: v, value: v }));
const uf = opts(
  'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(
    ' ',
  ),
);
const onboarding = [
  'lawyer_academic',
  'lawyer_professional',
  'lawyer_oab',
  'lawyer_areas',
  'lawyer_public',
  'lawyer_availability',
  'office_intent',
  'lawyer_review',
];
const fields = (id: string) =>
  S[id]?.fields.filter(
    (v) => (id==='lawyer_areas'||!v.label.startsWith('input_')) && !/^\d+$/.test(v.label),
  ) || [];
function Inner({ id, perfil }: { id: string; perfil: Perfil }) {
  const router = useRouter(),
    q = useSearchParams(),
    store = useStore(),
    { account: a, notifications, run, busy } = useAccount();
  const [flash, setFlash] = useState('');
  const go = (k: string, params: Record<string, string> = {}) => {
    setFlash('');
    router.push(
      rota(perfil, k) +
        (Object.keys(params).length ? '?' + new URLSearchParams(params) : ''),
    );
  };
  const nav = (
    k: string,
    label: string,
    params: Record<string, string> = {},
  ) => (
    <B key={k + label} secondary action={() => go(k, params)}>
      {label} ›
    </B>
  );
  const home = perfil === 'cliente' ? 'client_home' : 'lawyer_home';
  const valid = a?.oab?.status === 'approved';
  const update = async <T,>(
    fn: () => Promise<T>,
    next?: string,
    params: Record<string, string> = {},
  ) => {
    const result = await run(fn);
    if (result !== null) {
      if (next) go(next, params);
      else setFlash('Alteração registrada.');
    }
    return result;
  };
  const save = (section: string, v: Values, next?: string) =>
    update(() => A.preferences(section, v), next);
  const attendance =
    id === 'lawyer_home' ||
    id === 'home_empty' ||
    [
      'accepted',
      'close_lawyer',
      'closed_lawyer',
      'contact_external',
      'lawyer_aceitar_contato',
      'lawyer_analise_da_solicitacao',
      'lawyer_atendimentos',
      'lawyer_contato_liberado',
      'lawyer_recusar_solicitacao',
      'lawyer_solicitacoes_recebidas',
      'no_attend',
      'ongoing',
      'refused',
      'requests_accepted',
      'requests_refused',
    ].includes(id);
  const requests = useResource(
    A.requests,
    'requests',
    perfil === 'advogado' && attendance && !!valid,
  );
  const planArea = [
    'plans',
    'lawyer_assinatura',
    'lawyer_historico_de_assinatura',
    'lawyer_pagamento',
    'student_checkout',
    'student_complete',
    'student_history',
    'student_plan',
    'student_subscription',
  ].includes(id);
  const plans = useResource(A.plans, 'plans', planArea);
  const payments = useResource(A.payments, 'payments', planArea);
  const team = useResource(
    A.teams,
    'teams',
    perfil === 'advogado' && id.startsWith('office_') && !!a?.offices.length,
  );
  const people = useResource(
    A.professionals,
    'people',
    id === 'office_adicionar_advogado' &&
      !!a?.offices.some((v) => v.ownerId === store.user?.id),
  );
  const agenda = useResource(
    A.agenda,
    'agenda',
    id === 'lawyer_agenda_semanal',
  );
  const courseArea = [
    'student_home',
    'student_catalog',
    'student_course',
    'student_courses',
    'course_external',
  ].includes(id);
  const courses = useResource(
    A.courses,
    'courses',
    courseArea && hasStudent(a),
  );
  const accesses = useResource(
    () =>
      get<{ courseId: string; modulesCompleted: string[] }[]>(
        '/api/estudante/meus-cursos',
      ),
    'course_access',
    courseArea && hasStudent(a),
  );
  const tickets = useResource(
    A.lawTickets,
    'tickets',
    perfil === 'advogado' &&
      ['support_tickets', 'ticket_detail', 'ticket_sent'].includes(id),
  );
  const client = useResource(
    getClientArea,
    'client-area',
    perfil === 'cliente' &&
      [
        'contact_confirm',
        'cancel_confirm',
        'profile_edit',
        'profile_saved',
        'delete_confirm',
        'delete_done',
        'call_confirm',
        'external_return',
        'ticket_detail',
        'ticket_sent',
      ].includes(id),
  );
  const locations = useResource(
    () => get<{ id: string; name: string }[]>('/api/mapas/cidades'),
    'locations',
    id === 'client_onboarding_location',
  );
  type Search = { id: string; query: string; results: string[]; at: string };
  type Judgment = {
    id: string;
    title: string;
    text: string;
    result?: string;
    orgao?: string;
    relator?: string;
    date?: string;
    source: string;
    kind: string;
  };
  type Library = { history: Search[]; saved: string[]; used: number };
  const ia = id.startsWith('ia_');
  const library = useResource(
    () => get<Library>('/api/ia/biblioteca'),
    'ia-library',
    ia && hasAI(a),
  );
  const search =
    library.value?.history.find((v) => v.id === q.get('search')) ||
    library.value?.history[0];
  const resultIds =
    id === 'ia_saved'
      ? library.value?.saved || []
      : id === 'ia_results'
        ? search?.results || []
        : id.startsWith('ia_read')
          ? [
              q.get('id') ||
                (id === 'ia_read_2' ? 'tema-1113' : 'eresp-1493162'),
            ]
          : [];
  const judgements = useResource(
    () =>
      Promise.all(
        resultIds.map((x) =>
          get<Judgment>('/api/ia/julgado/' + encodeURIComponent(x)),
        ),
      ),
    resultIds.join(','),
    ia && hasAI(a) && resultIds.length > 0,
  );
  const office = team.value?.[0] || a?.offices[0];
  const plan =
    plans.value?.find((p) => p.id === q.get('plan')) ||
    plans.value?.find((p) => p.id === 'estudante' && id.startsWith('student_'));
  const req = requests.value?.find((r) => r.id === q.get('request'));
  const reqParam: Record<string, string> = req ? { request: req.id } : {};
  const course = courses.value?.find((c) => c.id === q.get('course'));
  const title =
    titulosPagina[id] ||
    titulos[rota(perfil, id)] ||
    S[id]?.title ||
    'Minha conta';
  const layout = (content: ReactNode, headline = title, desc?: string) => (
    <main className="ajc-main ajx-main">
      {(headline!==title||!(onboarding.includes(id)||id.startsWith('client_onboarding_')||id.startsWith('client_location_')||id==='lawyer_onboarding_complete'||['office_create','office_create_onboarding','office_link','office_invitation','office_rejected','office_adicionar_advogado','office_invites','office_invited','lawyer_validacao_da_oab','oab_review','oab_fix','oab_ok','lawyer_agenda_semanal'].includes(id)))&&<h1 className="ajx-title">{headline}</h1>}
      {desc && <p className="ajc-muted">{desc}</p>}
      {flash && (
        <p role="status" className="ajc-note">
          {flash}
        </p>
      )}
      {content}
    </main>
  );
  const form = (
    section: string,
    fs: Field[],
    next?: string,
    initial?: Values,
    button = 'Salvar',
    back?: () => void,
  ) => (
    <Form
      key={id}
      fields={fs}
      initial={initial || a?.preferences[section] || {}}
      onSave={(v) => void save(section, v, next)}
      back={back}
      button={button}
    />
  );
  const backHome = () => go(home);
  const studentNav = (
    <Nav>
      {nav('student_home', 'Início Estudante')}
      {nav('student_catalog', 'Catálogo de cursos')}
      {nav('student_courses', 'Meus cursos')}
      {nav('student_academic', 'Dados acadêmicos')}
      {nav('student_subscription', 'Minha assinatura')}
    </Nav>
  );
  const iaNav = (
    <div className="ajc-wrap">
      {nav('ia_home', 'Nova pesquisa')}
      {nav('ia_history', 'Histórico')}
      {nav('ia_saved', 'Salvos')}
      {nav('ia_credits', 'Créditos')}
    </div>
  );
  const officeNav = (
    <Nav>
      {nav('office_equipe_juridica', 'Equipe jurídica')}
      {nav('office_invites', 'Convites')}
      {nav('office_distribuicao_interna', 'Distribuição interna')}
      {nav('office_data', 'Dados do escritório')}
    </Nav>
  );
  if (!a) return <Loading />;
  // Onboarding H2: personal data retained through the same account repository.
  if (onboarding.includes(id)) {
    let idx = onboarding.indexOf(id),
      next = onboarding[idx + 1] || 'lawyer_onboarding_complete';
    if (id === 'office_intent')
      return layout(
        <Card>
          <p>Crie seu escritório ou prossiga de forma independente. O ingresso em outro escritório ocorre somente por convite.</p>
          <Nav>
            {valid&&nav('office_create_onboarding', 'Criar meu escritório')}
            {!valid&&<p>Criação disponível após validação da OAB.</p>}
            <B action={()=>void update(()=>A.preferences('office_intent',{skipped:true}),'lawyer_review')}>Agora não</B>
          </Nav>
        </Card>,
      );
    if (id === 'lawyer_review')
      return layout(
        <>
          <Card>
            {onboarding.slice(0, 6).map((k) => (
              <div className="ajc-row" key={k}>
                <div>
                  <strong>{S[k]?.title}</strong>
                  <p className="ajc-muted">
                    {a.preferences[k] ? 'Dados preenchidos' : 'Não preenchido'}
                  </p>
                </div>
                {nav(k, 'Editar')}
              </div>
            ))}
            <B action={() => go('lawyer_onboarding_complete')}>
              Concluir cadastro profissional
            </B>
          </Card>
        </>,
      );
    let fs = fields(id);
    if(id==='lawyer_oab')fs=fs.filter(x=>x.name!=='pro-oab-type');
    if (id === 'lawyer_availability')
      fs = [...fs,f('notifications','Receber notificações','checkbox',false)];
    return layout(
      <>
        <div className="ajx-kicker">
          Onboarding profissional · {idx + 1} de 8
        </div>
        <div className="ajx-progress">
          <div style={{ width: ((idx + 1) / 8) * 100 + '%' }} />
        </div>
        <p className="ajc-muted">{S[id]?.description}</p>
        {id==='lawyer_oab'&&<p className="ajc-muted">Inscrição principal. As suplementares podem ser cadastradas e validadas individualmente.</p>}
        <Form
          key={id}
          fields={fs}
          initial={a.preferences[id]||(id==='lawyer_professional'?{'pro-professional-name':a.profile.name}:undefined)}
          button="Continuar"
          back={idx ? () => go(onboarding[idx - 1]) : undefined}
          onSave={(v) =>
            void update(async () => {
              if(id==='lawyer_oab')await A.submitValidation('oab',{...v,'pro-oab-type':'principal'});
              await A.preferences(id,v);
              return true;
            }, next)
          }
        />
        {(id==='lawyer_oab'||id==='lawyer_academic') && (
          <B secondary action={()=>void update(()=>A.preferences(id,{skipped:true}),next)}>
            Informar depois
          </B>
        )}
      </>,
    );
  }
  if (
    id === 'lawyer_onboarding_complete' ||
    id === 'client_onboarding_complete'
  )
    return layout(
      <Card>
        <div
          className="success-mark"
          style={{ fontSize: 34, color: '#10233f' }}
        >
          ✓
        </div>
        <h2>Tudo pronto!</h2>
        <p>
          {perfil === 'advogado'
            ? 'Seu cadastro profissional foi concluído. Acompanhe a validação da OAB na sua conta.'
            : 'Encontre profissionais e acompanhe suas solicitações.'}
        </p>
        <B action={() => void update(()=>A.completeOnboarding(perfil), home)}>Começar</B>
      </Card>,
    );
  if (id === 'client_onboarding_location')
    return layout(
      <Card>
        <h2>Profissionais na sua região</h2>
        <p>Escolha a referência de busca. Os pontos de GPS abaixo são cenários fictícios do Mock.</p>
        <Nav>
          {locations.value?.map((loc) => (
            <B
              key={loc.id}
              action={() =>
                void update(
                  () =>
                    post('/api/mapas/localizacao', {
                      locationId: loc.id,
                      permission: 'granted',
                    }),
                  'client_location_confirm',
                  { city: loc.name },
                )
              }
            >
              {loc.name}
            </B>
          ))}
          {nav('client_location_manual', 'Informar outro endereço')}
          {nav('client_location_manual','Usar endereço residencial',{source:'residential'})}
        </Nav>
      </Card>,
    );
  if (id === 'client_location_manual')
    return layout(
      form(
        id,
        [f('address','Logradouro'),f('addressNumber','Número ou S/N'),f('zipCode','CEP','text',false),f('city','Cidade'),f('uf','UF / região'),f('country','País'),f('lat','Latitude confirmada (simulação)'),f('lng','Longitude confirmada (simulação)'),f('source','Origem','select',true,[{label:'Endereço manual',value:'manual'},{label:'Residencial confirmado',value:'residential'}])],
        'client_location_confirm',
        {...(q.get('source')==='residential'?a.residentialAddress:{}),city:a.residentialAddress?.city||a.profile.city,uf:a.residentialAddress?.uf||a.profile.uf,country:a.residentialAddress?.country||'BR',source:q.get('source')||'manual'},
        'Confirmar',
        () => go('client_onboarding_location'),
      ),
    );
  if (id === 'client_location_confirm')
    return layout(
      <Card>
        <p>
          Localização:{' '}
          <strong>
            {q.get('city') || a.profile.city} / {a.profile.uf}
          </strong>
        </p>
        <Nav>
          {nav('client_contact_preferences', 'Confirmar localização')}
          {nav('client_location_manual', 'Alterar endereço')}
        </Nav>
      </Card>,
    );
  if (id === 'client_location_unavailable')
    return layout(
      <Card>
        <p>
          Informe um endereço completo para continuar.
        </p>
        <Nav>
          {nav('client_location_manual', 'Informar endereço')}
        </Nav>
      </Card>,
    );
  if (id === 'client_contact_preferences')
    return layout(
      <>
        {form(
          id,
          [
            f('whatsapp', 'WhatsApp', 'checkbox', false),
            f('phone', 'Ligação', 'checkbox', false),
            f('email', 'E-mail', 'checkbox', false),
            
          ],
          'client_onboarding_complete',
          undefined,
          'Salvar preferências',
        )}
        <B secondary action={()=>void update(()=>A.preferences(id,{}),'client_onboarding_complete')}>Agora não</B>
      </>,
      'Como prefere ser contatado?',
    );
  // Professional dashboard and requests: transitions driven by current request state.
  if (attendance) {
    const all = requests.value || [],
      pending = all.filter((v) => ['pending', 'pendente'].includes(v.status)),
      accepted = all.filter((v) => ['accepted', 'aceita'].includes(v.status)),
      refused = all.filter((v) => ['declined', 'recusada'].includes(v.status));
    const card = (r: A.LawRequest) => (
      <Card key={r.id}>
        <div className="ajx-row">
          <strong>{r.area || 'Solicitação de contato'}</strong>
          <span className="ajx-badge">{status(r.status)}</span>
        </div>
        <p>{r.description || r.descricao || r.summary}</p>
        <small>{r.id}</small>
        <Nav>
          {nav('lawyer_analise_da_solicitacao', 'Ver detalhes', {
            request: r.id,
          })}
        </Nav>
      </Card>
    );
    if (id === 'lawyer_home' || id === 'home_empty')
      return layout(
        <>
          <Card>
            <h2>Olá, {a.profile.name}</h2>
            <p>
              {valid
                ? a.online
                  ? 'Disponível para novas solicitações'
                  : 'Você está offline'
                : 'Valide sua OAB para receber novas solicitações.'}
            </p>
            {valid ? (
              <B action={() => void update(() => A.setOnline(!a.online))}>
                {a.online ? 'Ficar offline' : 'Ficar online'}
              </B>
            ) : (
              nav('lawyer_validacao_da_oab', 'Validar OAB')
            )}
          </Card>
          {valid && (
            <>
              <h2>Novas solicitações ({pending.length})</h2>
              {pending.length ? (
                pending.map(card)
              ) : (
                <Empty>Nenhuma nova solicitação.</Empty>
              )}
              {nav('lawyer_atendimentos', 'Ver todos os atendimentos')}
            </>
          )}
        </>,
        'Início',
      );
    if (!valid)
      return layout(
        <Card>
          <p>Valide sua OAB para acessar os atendimentos.</p>
          {nav('lawyer_validacao_da_oab', 'Validar OAB')}
        </Card>,
      );
    if (
      [
        'lawyer_atendimentos',
        'lawyer_solicitacoes_recebidas',
        'requests_accepted',
        'requests_refused',
        'no_attend',
      ].includes(id)
    ) {
      const list =
        id === 'lawyer_solicitacoes_recebidas'
          ? pending
          : id === 'requests_accepted'
            ? accepted
            : id === 'requests_refused'
              ? refused
              : all;
      return layout(
        <>
          <div className="ajc-wrap">
            {nav('lawyer_atendimentos', 'Todas')}
            {nav(
              'lawyer_solicitacoes_recebidas',
              `Solicitadas (${pending.length})`,
            )}
            {nav('requests_accepted', `Aceitas (${accepted.length})`)}
            {nav('requests_refused', `Recusadas (${refused.length})`)}
          </div>
          {requests.error ? (
            <Empty>{requests.error}</Empty>
          ) : !requests.value ? (
            <Loading />
          ) : list.length ? (
            list.map(card)
          ) : (
            <Empty>Nenhum atendimento nesta situação.</Empty>
          )}
        </>,
      );
    }
    if (!requests.value)
      return layout(
        requests.error ? <Empty>{requests.error}</Empty> : <Loading />,
      );
    if (!req)
      return layout(
        <Card>
          <p>Selecione um atendimento.</p>
          {nav('lawyer_atendimentos', 'Atendimentos')}
        </Card>,
      );
    const isPending = ['pending', 'pendente'].includes(req.status),
      isAccepted = ['accepted', 'aceita'].includes(req.status);
    const detail = (
      <Card>
        <h3>{req.area || 'Solicitação de contato'}</h3>
        <span className="ajx-badge">{status(req.status)}</span>
        <p>{req.description || req.descricao}</p>
        <p className="ajc-muted">{req.id}</p>
      </Card>
    );
    if (id === 'lawyer_aceitar_contato' && isPending)
      return layout(
        <>
          {detail}
          <Card>
            <p>Ao aceitar, o contato será liberado para o cliente.</p>
            <B
              action={() =>
                void update(
                  () => A.decide(req.id, 'accepted'),
                  'accepted',
                  reqParam,
                )
              }
            >
              Confirmar aceite
            </B>
            {nav('lawyer_analise_da_solicitacao', 'Voltar', reqParam)}
          </Card>
        </>,
      );
    if (id === 'lawyer_recusar_solicitacao' && isPending)
      return layout(
        <>
          {detail}
          <Form
            fields={fields(id)}
            button="Confirmar recusa"
            back={() => go('lawyer_analise_da_solicitacao', reqParam)}
            onSave={(v) =>
              void update(
                () =>
                  A.decide(
                    req.id,
                    'declined',
                    String(Object.values(v)[0] || ''),
                  ),
                'refused',
                reqParam,
              )
            }
          />
        </>,
      );
    if (id === 'close_lawyer' && isAccepted)
      return layout(
        <>
          {detail}
          <Card>
            <p>Confirme o encerramento deste atendimento.</p>
            <B
              action={() =>
                void update(
                  () => A.closeRequest(req.id),
                  'closed_lawyer',
                  reqParam,
                )
              }
            >
              Encerrar atendimento
            </B>
          </Card>
        </>,
      );
    return layout(
      <>
        {detail}
        <Card>
          <Nav>
            {isPending &&
              nav('lawyer_aceitar_contato', 'Aceitar contato', reqParam)}
            {isPending &&
              nav(
                'lawyer_recusar_solicitacao',
                'Recusar solicitação',
                reqParam,
              )}
            {isAccepted &&
              id !== 'lawyer_contato_liberado' &&
              nav('lawyer_contato_liberado', 'Ver contato liberado', reqParam)}
            {isAccepted &&
              nav('contact_external', 'Continuar atendimento', reqParam)}
            {isAccepted &&
              nav('close_lawyer', 'Encerrar atendimento', reqParam)}
            {nav('lawyer_atendimentos', 'Voltar aos atendimentos')}
          </Nav>
          {isAccepted && id === 'lawyer_contato_liberado' && (
            <>
              <p>
                Contato autorizado. As condições do atendimento devem ser
                tratadas diretamente com o cliente.
              </p>
              {req.contact && (
                <div>
                  <strong>{req.contact.name}</strong>
                  <p>{req.contact.email}</p>
                  <p>{req.contact.phone}</p>
                </div>
              )}
            </>
          )}
        </Card>
      </>,
    );
  }
  if (
    ['lawyer_validacao_da_oab', 'oab_review', 'oab_ok', 'oab_fix'].includes(id)
  ) {
    const v = a.oab;
    return layout(
      <>
        <Card>
          <h3>
            {v
              ? v.status === 'pending'
                ? 'Em análise'
                : v.status === 'approved'
                  ? 'OAB validada'
                  : status(v.status)
              : 'OAB não validada'}
          </h3>
          {v?.status === 'pending' ? (
            <p>Documentos recebidos. Aguarde a análise.</p>
          ) : v?.status === 'approved' ? (
            <p>Sua inscrição foi validada. Você pode receber solicitações.</p>
          ) : (
            <p>Informe os dados da inscrição profissional para validação.</p>
          )}
        </Card>
        {v?.reason&&<Card><p>{v.reason}</p></Card>}
        {a.oabRegistrations?.filter(r=>r.type==='suplementar').map(r=><Card key={r.id}><strong>Suplementar {r.uf} {r.number}</strong><p>{status(r.status)}</p>{r.reason&&<p>{r.reason}</p>}</Card>)}
        {(!v || ['declined', 'needs_review','revoked'].includes(v.status)) && (
          <Form
            fields={fields('lawyer_oab')}
            initial={a.preferences.lawyer_oab}
            button="Enviar para análise"
            onSave={(v) =>
              void update(async () => {
                await A.preferences('lawyer_oab', v);
                return A.submitValidation('oab', v);
              }, 'oab_review')
            }
          />
        )}
        {v?.status==='approved'&&<Form fields={fields('lawyer_oab')} initial={{'pro-oab-type':'suplementar'}} button="Adicionar inscrição ou alterar principal" onSave={values=>void update(()=>A.submitValidation('oab',values),'lawyer_validacao_da_oab')}/>}
      </>,
    );
  }
  if (id === 'lawyer_meu_perfil')
    return layout(
      <>
        <Card>
          <h2>{a.profile.name}</h2>
          <p>
            {a.profile.city} / {a.profile.uf}
          </p>
          <p>{valid ? 'OAB validada' : 'OAB não validada'}</p>
        </Card>
        <Nav>
          {nav('academic_edit', 'Dados acadêmicos')}
          {nav('professional_edit', 'Dados profissionais')}
          {nav('lawyer_validacao_da_oab', 'Dados da OAB')}
        </Nav>
      </>,
    );
  if (id === 'academic_edit' || id === 'professional_edit') {
    const section =
      id === 'academic_edit' ? 'lawyer_academic' : 'lawyer_professional';
    return layout(
      form(section, fields(section), 'profile_ok', a.preferences[section]),
    );
  }
  if (id === 'profile_ok')
    return layout(
      <Card>
        <p>Consulte seus dados atualizados.</p>
        {nav('lawyer_meu_perfil', 'Meu perfil')}
      </Card>,
    );
  if (id === 'lawyer_disponibilidade')
    return layout(
      <>
        <Card>
          <h3>
            {valid
              ? a.online
                ? 'Online'
                : 'Offline'
              : 'Validação da OAB pendente'}
          </h3>
          {valid && (
            <B action={() => void update(() => A.setOnline(!a.online))}>
              {a.online ? 'Ficar offline' : 'Ficar online'}
            </B>
          )}
        </Card>
        <Nav>
          {nav('lawyer_agenda_semanal', 'Agenda semanal')}
          {nav(
            'lawyer_preferencias_de_atendimento',
            'Preferências de atendimento',
          )}
          {nav('radius', 'Raio de atendimento')}
        </Nav>
      </>,
    );
  if (id === 'lawyer_agenda_semanal') {
    const days = [
      'Domingo',
      'Segunda',
      'Terça',
      'Quarta',
      'Quinta',
      'Sexta',
      'Sábado',
    ];
    return layout(
      <>
        {agenda.value?.map((v) => (
          <Card key={v.id}>
            <div className="ajx-row">
              <span>
                {days[v.day]} · {v.start} – {v.end}
              </span>
              <B
                secondary
                action={() =>
                  void update(() =>
                    post('/api/advogado/agenda/remover', { id: v.id }),
                  ).then(() => agenda.reload())
                }
              >
                Remover
              </B>
            </div>
          </Card>
        ))}
        <Form
          fields={[
            f(
              'day',
              'Dia',
              'select',
              true,
              days.map((label, i) => ({ label, value: String(i) })),
            ),
            f('start', 'Início', 'time'),
            f('end', 'Fim', 'time'),
          ]}
          button="Adicionar horário"
          onSave={(v) =>
            void update(() =>
              A.addSlot(Number(v.day), String(v.start), String(v.end)),
            ).then(() => agenda.reload())
          }
        />
        <Form fields={[f('timezone','Fuso horário (IANA)')]} initial={{timezone:'America/Maceio'}} button="Salvar fuso" onSave={v=>void update(()=>post('/api/advogado/agenda/fuso',v))}/>
        <Form fields={[f('source','Copiar de','select',true,days.map((label,i)=>({label,value:String(i)}))),f('target','Copiar para','select',true,days.map((label,i)=>({label,value:String(i)})))]} button="Copiar horários" onSave={v=>void update(()=>post('/api/advogado/agenda/copiar',v)).then(()=>agenda.reload())}/>
      </>,
    );
  }
  if (id === 'lawyer_preferencias_de_atendimento' || id === 'radius')
    return layout(
      form(
        'lawyer_availability',
        [
          f(
            'pro-work-mode',
            'Modalidade',
            'select',
            true,
            [{label:'Online',value:'online'},{label:'Presencial',value:'presencial'},{label:'Híbrido',value:'hibrido'}],
          ),
          f('pro-radius', 'Raio presencial (km)', 'number'),
          f('city', 'Cidade'),
          f('uf', 'UF', 'select', true, uf),
          f('source','Referência','select',true,[{label:'Endereço profissional',value:'professional'},{label:'GPS (simulado)',value:'gps'},{label:'Outro endereço',value:'manual'}]),
          f('address','Logradouro','text',false),f('addressNumber','Número','text',false),f('lat','Latitude (simulação)','text',false),f('lng','Longitude (simulação)','text',false),
        ],
        'availability_ok',
        a.preferences.lawyer_availability,
      ),
    );
  if (id === 'availability_ok')
    return layout(
      <Card>
        <p>Preferências atualizadas.</p>
        {nav('lawyer_disponibilidade', 'Disponibilidade')}
      </Card>,
    );
  // Subscriptions and payment status are read from the mock repository, not inferred from screen navigation.
  if (planArea) {
    const catalog = plans.value || [],
      pay = payments.value || [],
      student = id.startsWith('student_'),
      subs = a.subscriptions.filter(
        (s) => !student || s.planId === 'estudante',
      );
    const payPage = perfil === 'advogado' ? 'lawyer_pagamento' : 'plans';
    const selectedPay = pay.find((v) => v.id === q.get('payment'));
    const paymentCard = (v: A.Payment) => (
      <Card key={v.id}>
        <h3>{catalog.find((p) => p.id === v.planId)?.name || 'Pagamento'}</h3>
        <p>
          {money(v.amountCents)} · {dt(v.createdAt)}
        </p>
        <span className="ajx-badge">{status(v.status)}</span>
      </Card>
    );
    if (selectedPay)
      return layout(
        <>
          {paymentCard(selectedPay)}
          <Card>
            <p>
              {selectedPay.status === 'pending'
                ? 'Aguardando confirmação do pagamento.'
                : selectedPay.status === 'approved'
                  ? 'Pagamento confirmado. Consulte sua assinatura para verificar a liberação do acesso.'
                  : 'Não foi possível ativar a assinatura com este pagamento.'}
            </p>
            <Nav>
              {nav(
                student
                  ? 'student_subscription'
                  : perfil === 'advogado'
                    ? 'lawyer_assinatura'
                    : 'plans',
                'Minha assinatura',
              )}
              {nav('plans', 'Ver planos')}
            </Nav>
          </Card>
        </>,
        'Pagamento',
      );
    if (
      id === 'lawyer_pagamento' ||
      id === 'student_checkout' ||
      q.get('plan')
    ) {
      if (!plan)
        return layout(
          <Card>
            <p>Selecione um plano para continuar.</p>
            {nav('plans', 'Ver planos')}
          </Card>,
        );
      return layout(
        <Card>
          <h2>{plan.name}</h2>
          <h1>{money(plan.priceCents)}</h1>
          <p>Vigência: {plan.periodDays} dias</p>
          <p>Confira os dados do plano e confirme a contratação.</p>
          <B
            disabled={busy}
            action={async () => {
              const p = await update(() => A.checkout(plan.id));
              if (p) go(payPage, { payment: p.id });
            }}
          >
            Confirmar contratação
          </B>
          {nav('plans', 'Voltar aos planos')}
        </Card>,
        'Contratação',
      );
    }
    if (id.includes('history') || id.includes('historico'))
      return layout(
        <>
          {pay.filter((v) => !student || v.planId === 'estudante').length ? (
            pay
              .filter((v) => !student || v.planId === 'estudante')
              .map(paymentCard)
          ) : (
            <Empty>Nenhum pagamento registrado.</Empty>
          )}
        </>,
      );
    const current = (
      <>
        {subs.map((s) => (
          <Card key={s.id}>
            <h3>
              {catalog.find((p) => p.id === s.planId)?.name || 'Assinatura'}
            </h3>
            <p>
              {status(s.status)} · Vigência até {dt(s.validUntil)}
            </p>
            {['active', 'pending_validation'].includes(s.status) && (
              <B
                secondary
                action={() => {
                  if (confirm('Confirma o cancelamento desta assinatura?'))
                    void update(() => A.cancelPlan(s.id));
                }}
              >
                Cancelar assinatura
              </B>
            )}
            {s.status === 'pending_validation' &&
              nav('student_academic', 'Enviar dados acadêmicos')}
          </Card>
        ))}
      </>
    );
    if (
      id === 'lawyer_assinatura' ||
      id === 'student_subscription' ||
      id === 'student_complete'
    )
      return layout(
        <>
          {subs.length ? current : <Empty>Nenhuma assinatura ativa.</Empty>}
          {nav('plans', 'Ver planos')}
          {student
            ? nav('student_history', 'Histórico')
            : nav('lawyer_historico_de_assinatura', 'Histórico')}
        </>,
      );
    return layout(
      <>
        {current}
        {pay
          .filter((p) => p.status === 'pending')
          .map((p) => (
            <Card key={p.id}>
              <p>
                {catalog.find((v) => v.id === p.planId)?.name} · Pagamento
                pendente
              </p>
              {nav(payPage, 'Acompanhar pagamento', { payment: p.id })}
            </Card>
          ))}
        <h2>Planos e benefícios</h2>
        {catalog
          .filter((p) => !student || p.kind === 'student')
          .map((p) => (
            <Card key={p.id}>
              <h3>{p.name}</h3>
              <h2>
                {money(p.priceCents)} <small>/ {p.periodDays} dias</small>
              </h2>
              <p>
                {p.kind === 'student'
                  ? 'Acesso à Área Estudante após validação acadêmica.'
                  : p.features.includes('jurisprudencia')
                    ? 'Pesquisa e leitura de jurisprudências.'
                    : p.kind === 'addon'
                      ? 'Recurso adicional da assinatura.'
                      : 'Recursos da área ' +
                        (perfil === 'cliente' ? 'Cliente' : 'Advogado') +
                        '.'}
              </p>
              <B
                disabled={
                  subs.some(
                    (s) =>
                      s.planId === p.id &&
                      ['active', 'pending_validation'].includes(s.status),
                  ) ||
                  pay.some((v) => v.planId === p.id && v.status === 'pending')
                }
                action={() =>
                  go(p.kind === 'student' ? 'student_checkout' : payPage, {
                    plan: p.id,
                  })
                }
              >
                Contratar
              </B>
            </Card>
          ))}
        {!catalog.length && !plans.error && <Loading />}
        {plans.error && <Empty>{plans.error}</Empty>}
      </>,
    );
  }
  // Optional modules, independent of Home.
  if (id.startsWith('office_') || id === 'distribution_saved') {
    if (id === 'office_link' || id === 'office_invitation') {
      return layout(
        <>
          {a.invites.filter(i=>i.status==='pending').map(i=><Card key={i.id}><h3>{i.officeName||'Convite de escritório'}</h3><p>Ingresso automático após validação da inscrição e cumprimento dos requisitos, até {dt(i.expiresAt)}.</p></Card>)}
          {office ? (
            <Card>
              <h3>{office.name}</h3>
              {nav('office_home', 'Acessar escritório')}
            </Card>
          ) : (
            <Card>
              <p>Você não possui vínculo ativo.</p>
              {valid?nav('office_create', 'Criar escritório'):nav('lawyer_validacao_da_oab','Validar OAB')}
            </Card>
          )}
        </>,
      );
    }
    if (id === 'office_create' || id === 'office_create_onboarding') {
      if(!valid)return layout(<Card><p>Valide a OAB antes de criar escritório.</p>{nav('lawyer_validacao_da_oab','Validar OAB')}</Card>);
      if (office)
        return layout(
          <Card>
            <p>Você já está vinculado a {office.name}.</p>
            {nav(
              id === 'office_create_onboarding'
                ? 'lawyer_review'
                : 'office_home',
              'Continuar',
            )}
          </Card>,
        );
      return layout(
        <Form
          fields={fields('office_create')}
          button="Criar escritório"
          back={() =>
            go(
              id === 'office_create_onboarding'
                ? 'office_intent'
                : 'office_link',
            )
          }
          onSave={(v) =>
            void update(
              () => A.createOffice(String(v['office-name']), v),
              id === 'office_create_onboarding'
                ? 'lawyer_review'
                : 'office_created',
            )
          }
        />,
      );
    }
    if (id === 'office_rejected')
      return layout(
        <Card>
          <p>O convite não está mais disponível. Solicite um novo convite ao escritório, se necessário.</p>
          {nav('office_link', 'Vínculo com escritório')}
        </Card>,
      );
    if (!office || !valid)
      return layout(
        <Card>
          <p>Você precisa de um vínculo ativo com um escritório.</p>
          {nav('office_link', 'Vínculo com escritório')}
        </Card>,
      );
    if (id === 'office_home' || id === 'office_created')
      return layout(
        <>
          <Card>
            <h2>{office.name}</h2>
            <p>{office.members.length} integrante(s)</p>
          </Card>
          {officeNav}
        </>,
      );
    if (
      [
        'office_equipe_juridica',
        'office_overview_team',
        'office_team_full',
        'office_member',
      ].includes(id)
    )
      return layout(
        <>
          {office.team
            ?.filter(
              (v) =>
                id !== 'office_member' ||
                !q.get('member') ||
                v.id === q.get('member'),
            )
            .map((v) => (
              <Card key={v.id}>
                <h3>{v.name}</h3>
                <p>{v.id === office.ownerId ? 'Responsável' : 'Integrante'}</p>
                {nav('office_member', 'Ver dados', { member: v.id })}
              </Card>
            ))}
          {office.ownerId === store.user?.id &&
            nav('office_adicionar_advogado', 'Adicionar advogado')}
        </>,
      );
    if(id==='office_adicionar_advogado')return layout(<Form fields={[f('number','Número da OAB'),f('uf','UF da OAB','select',true,uf),f('email','E-mail do convidado (.test no Mock)','email')]} button="Enviar convite (72 horas)" onSave={v=>void update(()=>A.invite(office.id,v),'office_invited')}/>);
    if (id === 'office_invites' || id === 'office_invited')
      return layout(
        <>
          {office.pending?.length ? (
            office.pending.map((v) => (
              <Card key={v.id}><p>{v.name} · {v.status}</p><p>Expira em {dt(v.expiresAt)}</p>{office.ownerId===store.user?.id&&v.status==='pending'&&<B secondary action={()=>void update(()=>A.invitation(v.id,'cancel')).then(()=>team.reload())}>Cancelar</B>}{office.ownerId===store.user?.id&&['pending','expired','cancelled'].includes(v.status)&&<B action={()=>void update(()=>A.invitation(v.id,'resend')).then(()=>team.reload())}>Reenviar</B>}</Card>
            ))
          ) : (
            <Empty>Nenhum convite pendente.</Empty>
          )}
          {office.ownerId === store.user?.id &&
            nav('office_adicionar_advogado', 'Convidar advogado')}
        </>,
      );
    if (id === 'office_edit') {
      return layout(
        <Form
          fields={fields('office_create')}
          initial={{ ...office.details, 'office-name': office.name }}
          button="Salvar"
          onSave={(v) =>
            void update(
              () => A.saveOffice(office.id, String(v['office-name']), v),
              'office_saved',
            )
          }
        />,
      );
    }
    if (id === 'office_data' || id === 'office_saved')
      return layout(
        <Card>
          <h2>{office.name}</h2>
          {Object.entries(office.details || {})
            .filter(([k]) => k !== 'office-name')
            .map(([k, v]) => (
              <div className="ajc-row" key={k}>
                <span>
                  {fields('office_create').find((f) => f.name === k)?.label ||
                    k}
                </span>
                <strong>{String(v)}</strong>
              </div>
            ))}
          {office.ownerId === store.user?.id &&
            nav('office_edit', 'Editar dados')}
        </Card>,
      );
    return layout(
      <>
        {office.requests?.length ? (
          office.requests.map((r) => (
            <Card key={r.id}>
              <h3>{r.area || 'Solicitação'}</h3>
              <p>{r.description || r.descricao}</p>
              {office.ownerId === store.user?.id && (
                <Form
                  fields={[
                    f(
                      'member',
                      'Distribuir para',
                      'select',
                      true,
                      (office.team || []).map((v) => ({
                        label: v.name,
                        value: v.id,
                      })),
                    ),
                  ]}
                  button="Distribuir atendimento"
                  onSave={(v) =>
                    void update(
                      () =>
                        post('/api/escritorio/distribuir', {
                          officeId: office.id,
                          requestId: r.id,
                          userId: v.member,
                        }),
                      'distribution_saved',
                    )
                  }
                />
              )}
            </Card>
          ))
        ) : (
          <Empty>Nenhuma solicitação aguardando distribuição.</Empty>
        )}
        {nav('office_home', 'Voltar ao escritório')}
      </>,
    );
  }
  if (id === 'student_academic')
    return layout(
      <>
        <Card>
          <p>
            {a.academic
              ? status(a.academic.status)
              : 'Dados acadêmicos não enviados'}
          </p>
        </Card>
        {(!a.academic ||
          ['declined', 'needs_review'].includes(a.academic.status)) && (
          <Form
            fields={[
              f('institution', 'Instituição de ensino'),
              f('course', 'Curso'),
              f('period', 'Período'),
              f('document', 'Comprovante de vínculo', 'file', false),
            ]}
            initial={a.preferences.student_academic}
            button="Enviar para validação"
            onSave={(v) =>
              void update(async () => {
                await A.preferences('student_academic', v);
                return A.submitValidation('academic', v);
              })
            }
          />
        )}
      </>,
    );
  if (courseArea || id === 'student_access') {
    if (!hasStudent(a))
      return layout(
        <Card>
          <p>Ative o Plano Estudante para acessar os cursos.</p>
          <Nav>
            {nav('student_plan', 'Conhecer o plano')}
            {nav('student_academic', 'Dados acadêmicos')}
            {nav('student_subscription', 'Minha assinatura')}
          </Nav>
        </Card>,
      );
    if (id === 'student_home')
      return layout(
        <>
          <Card>
            <h2>Bem-vindo à Área Estudante</h2>
            <p>Acompanhe seus cursos e sua formação jurídica.</p>
          </Card>
          {studentNav}
        </>,
      );
    if (id === 'student_catalog' || id === 'student_courses') {
      const list = (courses.value || []).filter(
        (c) =>
          id !== 'student_courses' ||
          accesses.value?.some((x) => x.courseId === c.id),
      );
      return layout(
        <>
          {list.length ? (
            list.map((c) => (
              <Card key={c.id}>
                <h3>{c.name}</h3>
                <p>{c.modules.length} módulos</p>
                <B
                  action={() =>
                    void update(() => A.accessCourse(c.id), 'student_course', {
                      course: c.id,
                    })
                  }
                >
                  Acessar curso
                </B>
              </Card>
            ))
          ) : (
            <Empty>Nenhum curso nesta lista.</Empty>
          )}
          {nav('student_catalog', 'Ver catálogo')}
        </>,
      );
    }
    if (!course)
      return layout(<Card>{nav('student_catalog', 'Selecionar curso')}</Card>);
    return layout(
      <>
        <Card>
          <h2>{course.name}</h2>
          <p>
            Progresso:{' '}
            {accesses.value?.find((x) => x.courseId === course.id)
              ?.modulesCompleted.length || 0}{' '}
            de {course.modules.length} módulos
          </p>
        </Card>
        {course.modules.map((m) => (
          <Card key={m.id}>
            <h3>{m.title}</h3>
            <p>
              {accesses.value
                ?.find((x) => x.courseId === course.id)
                ?.modulesCompleted.includes(m.id)
                ? 'Concluído'
                : 'Pendente'}
            </p>
            <B
              action={() =>
                void update(() => A.progress(course.id, m.id)).then(() =>
                  accesses.reload(),
                )
              }
            >
              Marcar como concluído
            </B>
          </Card>
        ))}
      </>,
    );
  }
  if (ia) {
    if (!hasAI(a))
      return layout(
        <Card>
          <p>Seu plano não inclui acesso à pesquisa jurisprudencial.</p>
          {nav('plans', 'Conhecer planos e adicionais')}
        </Card>,
      );
    const cards = (judgements.value || []).map((j) => (
      <Card key={j.id}>
        <span className="ajx-badge">
          {j.kind === 'referencia' ? 'Referência' : 'STJ'}
        </span>
        <h3>{j.title}</h3>
        <small>
          {j.orgao} · {dt(j.date)}
        </small>
        <p>
          {j.text.slice(0, 280)}
          {j.text.length > 280 ? '…' : ''}
        </p>
        <div className="ajx-actions">
          <B action={() => go('ia_read_1', { id: j.id })}>Ler julgado</B>
          <B
            secondary
            action={() =>
              void update(() => post('/api/ia/salvar', { id: j.id })).then(() =>
                library.reload(),
              )
            }
          >
            {library.value?.saved.includes(j.id) ? '★ Salvo' : '☆ Salvar'}
          </B>
        </div>
      </Card>
    ));
    if (
      id === 'ia_home' &&
      (library.value?.history.filter(
        (h) => h.at.slice(0, 7) === new Date().toISOString().slice(0, 7),
      ).length || 0) >= 100
    )
      return layout(
        <>
          {iaNav}
          <Card>
            <h2>Limite atingido</h2>
            <p>Novas consultas estão indisponíveis neste ciclo.</p>
            {nav('ia_credits', 'Consultar saldo')}
          </Card>
        </>,
      );
    if (id === 'ia_home')
      return layout(
        <>
          {iaNav}
          <Form
            fields={[f('query', 'Sua dúvida jurídica', 'multiline')]}
            button="Pesquisar jurisprudências"
            onSave={async (v) => {
              const r = await update(() =>
                post<Search>('/api/ia/pesquisar', { query: v.query }),
              );
              if (r)
                go(r.results.length ? 'ia_results' : 'ia_empty', {
                  search: r.id,
                });
            }}
          />
        </>,
        'O que você quer descobrir?',
        'Descreva uma dúvida ou situação jurídica. Evite informar dados pessoais ou sigilosos.',
      );
    if (id === 'ia_results' || id === 'ia_empty')
      return layout(
        <>
          {iaNav}
          <Card>
            <small>Pesquisa</small>
            <h3>{search?.query || 'Nenhuma pesquisa selecionada'}</h3>
            <p>
              {search?.results.length || 0} resultados na base de
              jurisprudência.
            </p>
          </Card>
          {id === 'ia_results' && cards}
          {!resultIds.length && (
            <Empty>
              Nenhum resultado na base disponível. Isso não significa que não
              exista jurisprudência sobre o assunto.
            </Empty>
          )}
        </>,
      );
    if (id.startsWith('ia_read')) {
      let j = judgements.value?.[0];
      return layout(
        <>
          {j ? (
            <>
              <div className="ajx-actions">
                <B secondary action={() => router.back()}>
                  Voltar
                </B>
                <B secondary action={() => window.print()}>
                  Imprimir / PDF
                </B>
                <B
                  secondary
                  action={() =>
                    void update(() =>
                      post('/api/ia/salvar', { id: j.id }),
                    ).then(() => library.reload())
                  }
                >
                  {library.value?.saved.includes(j.id) ? 'Salvo' : 'Salvar'}
                </B>
              </div>
              <article className="ajx-paper">
                <div className="ajx-kicker">Superior Tribunal de Justiça</div>
                <h1>{j.title}</h1>
                <p>
                  {j.orgao} · {j.relator || 'Relator não informado'} ·{' '}
                  {dt(j.date)}
                </p>
                <h2>
                  {j.kind === 'referencia' ? 'Síntese de referência' : 'Ementa'}
                </h2>
                <p>{j.text}</p>
                {j.result && (
                  <>
                    <h2>Resultado</h2>
                    <p>{j.result}</p>
                  </>
                )}
                <a href={j.source} target="_blank" rel="noopener noreferrer">
                  Conferir no STJ ↗
                </a>
              </article>
            </>
          ) : judgements.error ? (
            <Empty>{judgements.error}</Empty>
          ) : (
            <Loading />
          )}
        </>,
        'Leitura do julgado',
      );
    }
    if (id === 'ia_history')
      return layout(
        <>
          {iaNav}
          {library.value?.history.length ? (
            library.value.history.map((h) => (
              <Card key={h.id}>
                <h3>{h.query}</h3>
                <p>
                  {dt(h.at)} · {h.results.length} resultados
                </p>
                {nav(
                  h.results.length ? 'ia_results' : 'ia_empty',
                  'Abrir pesquisa',
                  { search: h.id },
                )}
              </Card>
            ))
          ) : (
            <Empty>Nenhuma pesquisa realizada.</Empty>
          )}
        </>,
      );
    if (id === 'ia_saved')
      return layout(
        <>
          {iaNav}
          {cards.length ? cards : <Empty>Nenhum julgado salvo.</Empty>}
        </>,
      );
    return layout(
      <>
        {iaNav}
        <Card>
          <h3>Saldo de consultas</h3>
          <h1>
            {Math.max(
              0,
              100 -
                (library.value?.history.filter(
                  (h) =>
                    h.at.slice(0, 7) === new Date().toISOString().slice(0, 7),
                ).length || 0),
            )}{' '}
            / 100
          </h1>
          <p>As consultas realizadas ficam disponíveis no histórico.</p>
        </Card>
      </>,
    );
  }
  // Account preferences and shared notifications/support.
  if (id === 'lawyer_configuracoes')
    return layout(
      <Nav>
        {nav('lawyer_consentimentos', 'Consentimentos')}
        {nav('lawyer_termos_e_privacidade', 'Termos e privacidade')}
        {nav('office_link', 'Vínculo com escritório')}
        {nav('law_support', 'Suporte')}
        {nav('exit_confirm', 'Sair')}
      </Nav>,
    );
  if (id === 'lawyer_consentimentos')
    return layout(
      form(
        id,
        [
          f('notifications', 'Notificações', 'checkbox', false),
          f('location', 'Localização', 'checkbox', false),
          f('email', 'Comunicações por e-mail', 'checkbox', false),
        ],
        'consents_saved',
      ),
    );
  if (id === 'consents_saved' || id === 'settings_saved')
    return layout(
      <Card>
        <p>Preferências atualizadas.</p>
        {nav(
          perfil === 'advogado' ? 'lawyer_configuracoes' : 'client_settings',
          'Configurações',
        )}
      </Card>,
    );
  if (id === 'lawyer_termos_e_privacidade')
    return layout(
      <Nav>
        {nav('legal_document', 'Termos de uso', { legal: 'terms' })}
        {nav('legal_document', 'Política de privacidade', { legal: 'privacy' })}
      </Nav>,
    );
  if (id === 'legal_document') {
    const d =
      q.get('legal') === 'privacy'
        ? legalDocuments.privacy
        : legalDocuments.terms;
    return layout(
      <Card>
        <h2>{d.title}</h2>
        <p className="ajc-muted">
          Versão preliminar — documento ainda não homologado.
        </p>
        {d.blocks.map((b, i) =>
          b.heading ? <h3 key={i}>{b.text}</h3> : <p key={i}>{b.text}</p>,
        )}
      </Card>,
    );
  }
  if (id === 'notifications')
    return layout(
      <>
        {notifications.length ? (
          notifications.map((n) => (
            <Card key={n.id}>
              <h3>{n.title}</h3>
              <p>{n.description}</p>
              <small>
                {dt(n.date)} · {n.read ? 'Lida' : 'Nova'}
              </small>
              <B
                secondary
                action={async () => {
                  await update(() => A.markRead(n.id));
                  if (n.type === 'Solicitação' && n.requestId)
                    go('lawyer_analise_da_solicitacao', {
                      request: n.requestId,
                    });
                  else if (n.title.includes('Convite')) go('office_link');
                  else if (n.title.includes('Validação'))
                    go('lawyer_validacao_da_oab');
                  else if (n.title.includes('Pagamento'))
                    go('lawyer_assinatura');
                }}
              >
                Abrir
              </B>
            </Card>
          ))
        ) : (
          <Empty>Nenhuma notificação.</Empty>
        )}
      </>,
    );
  if (id === 'law_support')
    return layout(
      <Nav>
        {nav('support_help', 'Central de ajuda')}
        {nav('support_contact', 'Falar com suporte')}
        {nav('support_tickets', 'Meus chamados')}
      </Nav>,
    );
  if (id === 'support_help')
    return layout(
      <Card>
        {[
          'Como validar minha OAB?',
          'Como gerenciar meu plano?',
          'Como acompanhar uma solicitação?',
        ].map((t, i) => (
          <details key={t} style={{ padding: 12 }}>
            <summary>{t}</summary>
            <p>
              {
                [
                  'Envie os dados e acompanhe o status em Validar OAB.',
                  'Acesse Planos e benefícios para consultar sua assinatura.',
                  'Acesse Atendimentos para consultar as solicitações recebidas.',
                ][i]
              }
            </p>
          </details>
        ))}
        {nav('support_contact', 'Falar com suporte')}
      </Card>,
    );
  if (id === 'support_contact')
    return layout(
      <Form
        fields={[
          f('subject', 'Assunto'),
          f('message', 'Mensagem', 'multiline'),
        ]}
        button="Enviar chamado"
        onSave={(v) =>
          void update(
            () => A.createTicket(String(v.subject), String(v.message)),
            'ticket_sent',
          )
        }
      />,
    );
  if (['ticket_sent', 'ticket_detail', 'support_tickets'].includes(id)) {
    const list =
      perfil === 'cliente' ? client.value?.tickets || [] : tickets.value || [];
    const selected =
      id === 'ticket_detail'
        ? list.filter((t) => t.id === q.get('ticket'))
        : list;
    return layout(
      <>
        {selected.length ? (
          selected.map((t) => (
            <Card key={t.id}>
              <h3>{t.subject}</h3>
              <p>{t.message}</p>
              <small>
                {t.id} · {t.status}
              </small>
              {'reply' in t && <p>{String(t.reply)}</p>}
              {nav('ticket_detail', 'Ver chamado', { ticket: t.id })}
            </Card>
          ))
        ) : (
          <Empty>Nenhum chamado registrado.</Empty>
        )}
        {nav('support_contact', 'Falar com suporte')}
      </>,
    );
  }
  if (id === 'exit_confirm')
    return layout(
      <Card>
        <p>Deseja encerrar sua sessão?</p>
        <div className="ajx-actions">
          <B secondary action={backHome}>
            Voltar
          </B>
          <B
            action={async () => {
              const r = await run(async () => {
                await logout();
                return true;
              });
              if (r) {
                store.setUser(null);
                router.replace('/entrar');
              }
            }}
          >
            Sair
          </B>
        </div>
      </Card>,
    );
  // Complementary customer flows retain request IDs and use the same client repository.
  if (perfil === 'cliente') {
    const cr = client.value?.requests.find((r) => r.id === q.get('request'));
    const pp = client.value?.professionals.find(
      (p) => p.id === q.get('professional'),
    );
    const cp: Record<string, string> = cr ? { request: cr.id } : {};
    if (id === 'contact_confirm')
      return layout(
        <Card>
          {pp ? (
            <>
              <h3>{pp.name}</h3>
              <p>
                Confirme a solicitação de contato. O profissional receberá seu
                pedido.
              </p>
              <B
                action={async () => {
                  const r = await update(() =>
                    runClientAction('request_send', { professionalId: pp.id }),
                  );
                  if (r?.requestId)
                    go('client_request_detail', { request: r.requestId });
                }}
              >
                Enviar solicitação
              </B>
            </>
          ) : (
            <p>Selecione um profissional no mapa.</p>
          )}
          {nav('client_home', 'Voltar')}
        </Card>,
      );
    if (id === 'cancel_confirm')
      return layout(
        <Card>
          {cr?.status === 'pending' ? (
            <>
              <p>Cancelar a solicitação {cr.id}?</p>
              <B
                action={() =>
                  void update(
                    () =>
                      runClientAction('request_cancel', { requestId: cr.id }),
                    'client_request_detail',
                    cp,
                  )
                }
              >
                Confirmar cancelamento
              </B>
            </>
          ) : (
            <p>Solicitação indisponível para cancelamento.</p>
          )}
          {nav('client_requests', 'Minhas solicitações')}
        </Card>,
      );
    if (id === 'profile_edit' && !client.value)
      return layout(client.error ? <Empty>{client.error}</Empty> : <Loading />);
    if (id === 'profile_edit' && client.value)
      return layout(
        <Form
          fields={[
            f('name', 'Nome'),
            f('email', 'E-mail', 'email'),
            f('phone', 'Telefone', 'tel'),
            f('city', 'Cidade'),
            f('uf', 'UF', 'select', true, uf),
          ]}
          initial={{ ...client.value.profile }}
          onSave={(v) =>
            void update(
              () => runClientAction('save_profile', { profile: v }),
              'profile_saved',
            )
          }
        />,
      );
    if (id === 'delete_confirm')
      return layout(
        <Card>
          <p>Confirme o pedido de exclusão de conta.</p>
          <B
            action={() =>
              void update(
                () => runClientAction('confirm_delete', {}),
                'delete_done',
              )
            }
          >
            Confirmar pedido
          </B>
          {nav('client_profile', 'Voltar')}
        </Card>,
      );
    if (id === 'delete_done' || id === 'profile_saved')
      return layout(
        <Card>
          <p>
            {id === 'delete_done'
              ? 'Pedido registrado. Acompanhe sua solicitação pelo suporte.'
              : 'Dados atualizados.'}
          </p>
          {nav('client_profile', 'Meu perfil')}
        </Card>,
      );
    if (id === 'call_confirm' || id === 'external_return')
      return layout(
        <Card>
          <p>
            {cr?.status === 'accepted'
              ? 'Contato liberado. Consulte os detalhes da solicitação.'
              : 'Selecione um contato liberado.'}
          </p>
          {cr?.status === 'accepted' && id === 'call_confirm' && (
            <B
              action={() =>
                void update(
                  () =>
                    post('/api/contato/registrar', {
                      requestId: cr.id,
                      channel: 'phone',
                    }),
                  'external_return',
                  cp,
                )
              }
            >
              Continuar contato
            </B>
          )}
          {cr && nav('client_request_detail', 'Ver solicitação', cp)}
          {nav('client_contacts', 'Contatos liberados')}
        </Card>,
      );
    if (id === 'map_empty')
      return layout(
        <Card>
          <p>Nenhum profissional encontrado para os filtros selecionados.</p>
          {nav('client_home', 'Alterar filtros')}
        </Card>,
      );
  }
  return layout(
    <Card>
      <p>Selecione uma opção disponível na sua conta.</p>
      {nav(home, 'Voltar ao início')}
    </Card>,
  );
}
export function JourneyScreen(p: { id: string; perfil: Perfil }) {
  return (
    <Suspense fallback={<Loading />}>
      <Inner key={p.id} {...p} />
    </Suspense>
  );
}
