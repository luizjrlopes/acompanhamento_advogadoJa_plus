import api from '@/app/services/api';
export type Validation = {
  id: string;
  status: 'pending' | 'approved' | 'declined' | 'needs_review' | 'revoked';
  submittedAt?: string;
  decidedAt?: string;
  number?:string;
  uf?:string;
  type?:string;
  reason?:string;
};
export type Subscription = {
  id: string;
  planId: string;
  status: string;
  validUntil?: string;
  createdAt?: string;
};
export type Payment = {
  id: string;
  planId: string;
  status: string;
  amountCents: number;
  createdAt?: string;
};
export type MockPlan = {
  id: string;
  name: string;
  roles: string[];
  priceCents: number;
  features: string[];
  kind: string;
  periodDays: number;
};
export type Office = {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
  team?: { id: string; name: string }[];
  pending?: { id: string; name: string; status: string; expiresAt?:string;email?:string }[];
  details?: Record<string, string | boolean>;
  requests?: LawRequest[];
};
export type Invite = {
  id: string;
  officeId: string;
  lawyerId: string;
  status: string;
  officeName?: string;
  expiresAt?:string;
};
export type AccountContext = {
  firstProfile: 'cliente'|'advogado';
  profiles: Partial<Record<'cliente'|'advogado',{complete:boolean;steps:string[]}>>;
  onboardingComplete: boolean;
  online: boolean;
  oab: Validation | null;
  oabRegistrations:Validation[];
  residentialAddress?:Record<string,string>;
  academic: Validation | null;
  subscriptions: Subscription[];
  entitlements: string[];
  offices: Office[];
  invites: Invite[];
  profile: {
    name: string;
    email: string;
    phone: string;
    city: string;
    uf: string;
  };
  preferences: Record<string, Record<string, string | boolean>>;
};
export type LawRequest = {
  id: string;
  status: string;
  area?: string;
  summary?: string;
  description?: string;
  descricao?: string;
  clienteId?: string;
  professional?: { name: string; areaLabels: string };
  revision?: number;
  contact?: { name: string; email: string; phone: string };
};
export type LawNotification = {
  id: string;
  type: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
  target: string;
  requestId?: string | null;
};
export type Course = {
  id: string;
  name: string;
  modules: { id: string; title: string }[];
};
export type Ticket = {
  id: string;
  subject: string;
  message: string;
  status: string;
  at?: string;
  reply?: string;
};
export type WeekSlot = { id: string; day: number; start: string; end: string };
export async function context() {
  return (await api.get<AccountContext>('/api/contexto/conta')).data;
}
export async function activateProfile(profile:'cliente'|'advogado'){return (await api.post('/api/contexto/perfis',{profile})).data;}
export async function completeOnboarding(profile:'cliente'|'advogado') {
  return (await api.post('/api/contexto/onboarding',{profile})).data;
}
export async function preferences(
  section: string,
  values: Record<string, string | boolean>,
) {
  return (await api.post('/api/contexto/preferencias', { section, values }))
    .data;
}
export async function setOnline(online: boolean) {
  return (await api.post('/api/advogado/disponibilidade', { online })).data;
}
export async function plans() {
  return (await api.get<MockPlan[]>('/api/planos/catalogo')).data;
}
export async function payments() {
  return (await api.get<Payment[]>('/api/pagamentos')).data;
}
export async function checkout(planId: string, renewalId?: string) {
  return (
    await api.post<Payment>('/api/pagamentos/checkout', { planId, renewalId })
  ).data;
}
export async function cancelPlan(id: string) {
  return (await api.post<Subscription>('/api/assinaturas/cancelar', { id }))
    .data;
}
export async function submitValidation(
  kind: 'oab' | 'academic',
  details: Record<string, string | boolean> = {},
) {
  return (
    await api.post<Validation>(
      kind === 'oab' ? '/api/oab/validar' : '/api/estudante/validar',
      details,
    )
  ).data;
}
export async function requests() {
  return (await api.get<LawRequest[]>('/api/advogado/solicitacoes')).data;
}
export async function decide(
  id: string,
  decision: 'accepted' | 'declined',
  reason?: string,
) {
  return (
    await api.post<LawRequest>('/api/advogado/solicitacoes/decidir', {
      id,
      decision,
      reason,
    })
  ).data;
}
export async function closeRequest(id: string) {
  return (
    await api.post<LawRequest>('/api/advogado/solicitacoes/encerrar', { id })
  ).data;
}
export async function notifications() {
  return (await api.get<LawNotification[]>('/api/notificacoes')).data;
}
export async function markRead(id: string) {
  return (await api.post('/api/notificacoes/ler', { id })).data;
}
export async function agenda() {
  return (await api.get<WeekSlot[]>('/api/advogado/agenda')).data;
}
export async function addSlot(day: number, start: string, end: string) {
  return (await api.post<WeekSlot>('/api/advogado/agenda', { day, start, end }))
    .data;
}
export async function createOffice(
  name: string,
  details?: Record<string, string | boolean>,
) {
  return (await api.post<Office>('/api/escritorio/criar', { name, details }))
    .data;
}
export async function saveOffice(
  id: string,
  name: string,
  details?: Record<string, string | boolean>,
) {
  return (
    await api.post<Office>('/api/escritorio/dados', { id, name, details })
  ).data;
}
export async function teams() {
  return (await api.get<Office[]>('/api/escritorio/equipe')).data;
}
export async function professionals() {
  return (
    await api.get<{ id: string; name: string }[]>(
      '/api/escritorio/profissionais',
    )
  ).data;
}
export async function invite(officeId: string, details: Record<string,string|boolean>) {
  return (
    await api.post<Invite>('/api/escritorio/convidar', { officeId, ...details })
  ).data;
}
export async function invitation(
  id: string,
  decision: 'accepted' | 'declined',
) {
  return (await api.post<Invite>('/api/escritorio/convite', { id, decision }))
    .data;
}
export async function courses() {
  return (await api.get<Course[]>('/api/estudante/cursos')).data;
}
export async function accessCourse(courseId: string) {
  return (await api.post('/api/estudante/acessar', { courseId })).data;
}
export async function progress(courseId: string, moduleId: string) {
  return (await api.post('/api/estudante/progresso', { courseId, moduleId }))
    .data;
}
export async function lawTickets() {
  return (await api.get<Ticket[]>('/api/advogado/suporte')).data;
}
export async function createTicket(subject: string, message: string) {
  return (await api.post<Ticket>('/api/advogado/suporte', { subject, message }))
    .data;
}

export const readDomain = <T>(path: string) =>
  api.get<T>(path).then((r) => r.data);
export const writeDomain = <T>(path: string, body: Record<string, unknown>) =>
  api.post<T>(path, body).then((r) => r.data);
