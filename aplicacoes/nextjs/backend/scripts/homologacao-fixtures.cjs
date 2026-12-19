const crypto = require('node:crypto');
const id = (kind, slug) => crypto.createHash('sha256').update(`advogadoja-homologacao-v1:${kind}:${slug}`).digest('hex').slice(0, 24);
const date = (days = 0) => { const now = new Date(); now.setUTCHours(12, 0, 0, 0); now.setUTCDate(now.getUTCDate() + days); return now; };
const point = (lat, lon) => ({ lat, lon, simulated: true });
const preference = { channels: ['E-mail', 'WhatsApp'], time: 'Manhã', notifications: true, location: true, marketing: false };

const accounts = [
  { slug: 'cliente-pendente', name: 'Lia Exemplo', roles: ['Cliente'], state: 'onboarding pendente', journeys: ['J03'] },
  { slug: 'cliente-inicial', name: 'Mara Cenário', roles: ['Cliente'], state: 'pronta para solicitação nova', journeys: ['J02', 'J03', 'J04', 'H01'], clientReady: true, lat: -10.947, lon: -37.073 },
  { slug: 'cliente-historico', name: 'Nina Simulação', roles: ['Cliente'], state: 'com histórico e pendência', journeys: ['J04', 'H01'], clientReady: true, lat: -10.951, lon: -37.078 },
  { slug: 'advogado-pendente', name: 'Caio Exemplo', roles: ['Advogado'], state: 'OAB pendente', journeys: ['J05', 'J06'], lawyerReady: true },
  { slug: 'advogado-rejeitado', name: 'Davi Cenário', roles: ['Advogado'], state: 'OAB rejeitada; pode reenviar', journeys: ['J06'], lawyerReady: true },
  { slug: 'advogado-online', name: 'Ravi Simulação', roles: ['Advogado'], state: 'OAB aprovada; online; plano essencial', journeys: ['J07', 'H01'], lawyerReady: true, approved: true, online: true, lat: -10.955, lon: -37.069, areas: ['Cível', 'Trabalhista'], plan: 'advogado-essencial' },
  { slug: 'advogado-offline', name: 'Breno Exemplo', roles: ['Advogado'], state: 'OAB aprovada; offline', journeys: ['J07'], lawyerReady: true, approved: true, online: false, lat: -10.975, lon: -37.09, areas: ['Família'], plan: 'advogado-essencial' },
  { slug: 'escritorio-proprietario', name: 'Sara Cenário', roles: ['Advogado'], state: 'escritório próprio; Sociedade Plus; IA ativa', journeys: ['J08', 'J09', 'J10'], lawyerReady: true, approved: true, online: true, lat: -10.936, lon: -37.06, areas: ['Cível'], plan: 'sociedade-plus' },
  { slug: 'escritorio-membro', name: 'Téo Simulação', roles: ['Advogado'], state: 'vínculo de escritório', journeys: ['J08', 'J09'], lawyerReady: true, approved: true, online: true, lat: -10.94, lon: -37.063, areas: ['Cível'] },
  { slug: 'estudante-pendente', name: 'Ema Exemplo', roles: ['Estudante'], state: 'análise acadêmica pendente', journeys: ['J11'] },
  { slug: 'estudante-ativo', name: 'Ivo Cenário', roles: ['Estudante'], state: 'benefício estudante ativo', journeys: ['J11'], academicApproved: true, plan: 'estudante' },
];

function build(passwordHash) {
  const users = accounts.map((account, index) => {
    const email = `aj-hom-${account.slug}@example.test`;
    const user = {
      _id: id('user', account.slug), name: account.name, email,
      cpf: `FICT-HOM-${String(index + 1).padStart(3, '0')}`, passwordHash,
      confirmed: true, registrationComplete: true, roles: account.roles,
      phone: `+557999990${String(index + 1).padStart(4, '0')}`,
      details: { birthday: '1990-01-01', country: 'Brasil', city: 'Aracaju', uf: 'SE' },
      preferences: { ...preference },
      location: account.lat == null ? undefined : point(account.lat, account.lon),
      clientOnboarding: account.clientReady ? { completedAt: date(-2) } : {},
      lawyerOnboarding: account.lawyerReady ? { completedAt: date(-2) } : {},
      oab: account.approved ? `HOM${String(index + 1).padStart(5, '0')}` : undefined,
      oabUf: account.approved ? 'SE' : undefined,
      oabValidated: !!account.approved,
      oabVerifiedName: account.approved ? account.name : undefined,
      areas: account.areas || [],
      academicValidated: !!account.academicApproved,
      academic: account.academicApproved ? { institution: 'Instituto Fictício de Ensino', course: 'Direito', period: '5', enrollment: 'HOM-001' } : undefined,
      availability: { online: !!account.online, priority: true, consultation: true, modality: 'Online', city: 'Aracaju', uf: 'SE' },
    };
    return { slug: account.slug, journeys: account.journeys, state: account.state, doc: user };
  });
  const userId = slug => id('user', slug);
  const consents = accounts.flatMap(account => {
    const profile = account.clientReady ? 'Cliente' : account.lawyerReady ? 'Advogado' : null;
    if (!profile) return [];
    return [{ slug: account.slug, journeys: account.journeys, doc: { _id: id('consent', account.slug), user: userId(account.slug), profile,
      terms: { version: 'v0.1', at: date(-2) }, privacy: { version: 'v0.1', at: new Date(date(-2).getTime() + 60000) } } }];
  });
  const subscriptions = accounts.filter(account => account.plan).map(account => ({ slug: account.slug, journeys: account.journeys,
    doc: { _id: id('subscription', account.slug), user: userId(account.slug), plan: account.plan, status: 'ativo', until: date(90), renew: false,
      method: 'simulado', amountCents: 0, currency: 'BRL', startedAt: date(-2), aiQueryIds: [] } }));
  const operations = [
    { slug: 'oab-pendente', user: 'advogado-pendente', type: 'oab', status: 'pendente', data: { number: 'HOM00004', uf: 'SE', areas: ['Cível'] }, journeys: ['J05', 'J06'] },
    { slug: 'oab-rejeitada', user: 'advogado-rejeitado', type: 'oab', status: 'reprovado', data: { number: 'HOM00005', uf: 'SE', areas: ['Cível'] }, journeys: ['J06'] },
    { slug: 'academica-pendente', user: 'estudante-pendente', type: 'academic', status: 'pendente', data: { institution: 'Instituto Fictício de Ensino', course: 'Direito', period: '3', enrollment: 'HOM-002' }, journeys: ['J11'] },
  ].map(row => ({ slug: row.slug, journeys: row.journeys,
    doc: { _id: id('operation', row.slug), user: userId(row.user), type: row.type, status: row.status, data: row.data } }));
  const offices = [{ slug: 'escritorio', journeys: ['J08', 'J09', 'J10'], doc: { _id: id('office', 'principal'), name: 'Escritório Cenário (fictício)', modality: 'Digital', distribution: 'Rodízio',
    members: [{ user: userId('escritorio-proprietario'), name: 'Sara Cenário', role: 'Proprietário', joinedAt: date(-2) },
      { user: userId('escritorio-membro'), name: 'Téo Simulação', role: 'Membro', joinedAt: date(-2) }] } }];
  const requests = [
    { slug: 'historico-encerrado', status: 'encerrada', active: false, deadline: date(-1), rating: { score: 5, comment: 'Atendimento fictício' }, journeys: ['J04', 'H01'] },
    { slug: 'historico-pendente', status: 'pendente', active: true, deadline: date(1), journeys: ['J04', 'H01'] },
  ].map(row => ({ slug: row.slug, journeys: row.journeys, doc: { _id: id('request', row.slug), client: userId('cliente-historico'), lawyer: userId('advogado-online'),
    assignee: userId('advogado-online'), area: 'Cível', type: 'Consultoria', status: row.status, deadline: row.deadline,
    description: 'Solicitação fictícia para homologação', channels: ['E-mail'], released: row.active ? [] : ['E-mail'], active: row.active, rating: row.rating } }));
  const courses = [{ slug: 'curso-introducao', journeys: ['J11'], doc: { _id: id('course', 'introducao'), name: 'Introdução à prática jurídica (fictício)', description: 'Conteúdo simulado para homologação.', modules: ['Apresentação', 'Exercício simulado'] } }];
  return { users, consents, subscriptions, operations, offices, requests, courses };
}
module.exports = { id, accounts, build };
