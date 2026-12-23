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
  { slug: 'estudante-pendente', name: 'Ema Exemplo', roles: ['Cliente'], state: 'análise acadêmica pendente', journeys: ['J11'] },
  { slug: 'estudante-ativo', name: 'Ivo Cenário', roles: ['Cliente'], state: 'benefício estudante ativo', journeys: ['J11'], academicApproved: true, plan: 'estudante' },
  // Os dez participantes do protótipo e seis em SP, RJ e MG. Outros cadastros
  // elegíveis continuam entrando pela consulta normal ao MongoDB.
  { slug: 'home-ana', name: 'Ana Souza', title: 'Dra.', oab: '123456', oabUf: 'SP', areas: ['Criminal','Cível'], online: true, lat: -10.934913, lon: -37.064819 },
  { slug: 'home-rafael', name: 'Rafael Costa', title: 'Dr.', oab: '445566', oabUf: 'SP', areas: ['Criminal','Trabalhista'], online: true, lat: -10.948267, lon: -37.078420 },
  { slug: 'home-beatriz', name: 'Beatriz Lima', title: 'Dra.', oab: '778899', oabUf: 'SP', areas: ['Família','Cível'], online: false, lat: -10.940000, lon: -37.050765 },
  { slug: 'home-marcos', name: 'Marcos Vieira', title: 'Dr.', oab: '223344', oabUf: 'SP', areas: ['Trabalhista','Empresarial'], online: true, lat: -10.912020, lon: -37.098498 },
  { slug: 'home-taina', name: 'Tainá Freitas', title: 'Dra.', oab: '334455', oabUf: 'SP', areas: ['Criminal','Consumidor'], online: false, lat: -10.986765, lon: -37.070000 },
  { slug: 'home-bruno', name: 'Bruno Nunes', title: 'Dr.', oab: '118822', oabUf: 'SP', areas: ['Bancário','Tributário'], online: true, lat: -10.890281, lon: -37.046387 },
  { slug: 'home-paula', name: 'Paula Almeida', title: 'Dra.', oab: '554433', oabUf: 'SP', areas: ['Direito Intelectual','Empresarial'], online: true, lat: -10.940000, lon: -37.134118 },
  { slug: 'home-diego', name: 'Diego Gomes', title: 'Dr.', oab: '762211', oabUf: 'SP', areas: ['Trânsito','Cível'], online: false, lat: -10.989601, lon: -37.019480 },
  { slug: 'home-caio', name: 'Caio Santos', title: 'Dr.', oab: '667788', oabUf: 'SP', areas: ['Trabalhista','Previdenciário'], online: true, lat: -10.930000, lon: -36.960000 },
  { slug: 'home-helena', name: 'Helena Martins', title: 'Dra.', oab: '990144', oabUf: 'SP', areas: ['Imobiliário','Cível'], online: true, lat: -10.920000, lon: -36.900000 },
  { slug: 'home-camila', name: 'Camila Rocha', title: 'Dra.', oab: '345678', oabUf: 'SP', areas: ['Cível','Consumidor'], online: true, lat: -23.5477, lon: -46.6376, city: 'São Paulo', uf: 'SP' },
  { slug: 'home-andre', name: 'André Barbosa', title: 'Dr.', oab: '456789', oabUf: 'SP', areas: ['Trabalhista','Empresarial'], online: false, lat: -22.9060, lon: -47.0610, city: 'Campinas', uf: 'SP' },
  { slug: 'home-juliana', name: 'Juliana Azevedo', title: 'Dra.', oab: '234567', oabUf: 'RJ', areas: ['Família','Cível'], online: true, lat: -22.9111, lon: -43.2057, city: 'Rio de Janeiro', uf: 'RJ' },
  { slug: 'home-felipe', name: 'Felipe Duarte', title: 'Dr.', oab: '345678', oabUf: 'RJ', areas: ['Criminal','Trânsito'], online: false, lat: -22.8828, lon: -43.1039, city: 'Niterói', uf: 'RJ' },
  { slug: 'home-larissa', name: 'Larissa Mendes', title: 'Dra.', oab: '123987', oabUf: 'MG', areas: ['Previdenciário','Família'], online: true, lat: -19.9208, lon: -43.9378, city: 'Belo Horizonte', uf: 'MG' },
  { slug: 'home-gustavo', name: 'Gustavo Ribeiro', title: 'Dr.', oab: '456123', oabUf: 'MG', areas: ['Tributário','Empresarial'], online: true, lat: -18.9186, lon: -48.2772, city: 'Uberlândia', uf: 'MG' },
];

for (const account of accounts.filter(row => row.slug.startsWith('home-'))) {
  Object.assign(account, { roles: ['Advogado'], state: 'OAB aprovada; plano ativo; Home Cliente',
    journeys: ['J03', 'J04', 'J07', 'H01'], lawyerReady: true, approved: true, plan: 'advogado-essencial' });
}

function build(passwordHash) {
  const users = accounts.map((account, index) => {
    const email = `aj-hom-${account.slug}@example.test`;
    const user = {
      _id: id('user', account.slug), name: account.name, email,
      professionalTitle: account.title,
      cpf: `FICT-HOM-${String(index + 1).padStart(3, '0')}`, passwordHash,
      confirmed: true, registrationComplete: true, roles: account.roles,
      phone: `+557999990${String(index + 1).padStart(4, '0')}`,
      details: { birthday: '1990-01-01', country: 'Brasil', city: account.city || 'Aracaju', uf: account.uf || 'SE' },
      preferences: { ...preference },
      location: account.lat == null ? undefined : point(account.lat, account.lon),
      clientOnboarding: account.clientReady ? { completedAt: date(-2) } : {},
      lawyerOnboarding: account.lawyerReady ? { completedAt: date(-2) } : {},
      oab: account.approved ? (account.oab || `HOM${String(index + 1).padStart(5, '0')}`) : undefined,
      oabUf: account.approved ? (account.oabUf || 'SE') : undefined,
      oabValidated: !!account.approved,
      oabVerifiedName: account.approved ? account.name : undefined,
      areas: account.areas || [],
      academicValidated: !!account.academicApproved,
      academic: account.academicApproved ? { institution: 'Instituto Fictício de Ensino', course: 'Direito', period: '5', enrollment: 'HOM-001' } : undefined,
      availability: { online: !!account.online, priority: true, consultation: true, modality: 'Online', city: account.city || 'Aracaju', uf: account.uf || 'SE' },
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
  const courses = [{ slug: 'curso-introducao', journeys: ['J11'], doc: { _id: id('course', 'introducao'), name: 'Introdução à prática jurídica (fictício)', description: 'Conteúdo simulado para homologação.' } }];
  return { users, consents, subscriptions, operations, offices, requests, courses };
}
module.exports = { id, accounts, build };
