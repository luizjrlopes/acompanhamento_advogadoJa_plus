const cfg = window.__AJ_SCENARIO || {};
const mem = new Map();
const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => { mem.set(k, String(v)); }, removeItem: (k) => { mem.delete(k); } };
const clone = (x) => JSON.parse(JSON.stringify(x));
const mock = runtime.browserMock({ storage, fetcher: async (url) => ({ ok: true, json: async () => clone(seeds_namespaceObject[url.split('/').pop()]) }), uuid: () => crypto.randomUUID?.() || 'id-' + Math.random().toString(36).slice(2) });
const now = () => new Date().toISOString();
const uid = (p) => (p === 'cliente' ? '000000000000000000000001' : '000000000000000000000002');
function setSnapshot(x) {
    const p = cfg.profile || 'cliente', u = x.usuarios.find((r) => r.id === uid(p)), id = cfg.id || '', v = cfg.variant || '', s = cfg.state || 0, c = cfg.context || {}, tab = cfg.tab || '', n = (v + ' ' + tab).toLowerCase();
    let query = new URLSearchParams();
    const law = p === 'advogado';
    const label = String(cfg.stateName || '').toLowerCase();
    const combined = (n + ' ' + label).toLowerCase();
    if (!u)
        return query;
    u.onboardingComplete = !cfg.onboarding;
    u.demoOnline = c.online !== false && !(id === 'lawyer_home' && s === 1) && !/oab pendente/i.test(v);
    let status = 'approved';
    if (c.oab === 'pending' || id === 'lawyer_home' && s === 2 || tab === 'oab' || cfg.onboarding)
        status = 'pending';
    if (id === 'oab_fix' || id === 'lawyer_validacao_da_oab' && /correção necessária/i.test(v) && cfg.step > 2)
        status = 'needs_review';
    if (cfg.onboarding && ['lawyer_academic', 'lawyer_professional', 'lawyer_oab'].includes(id))
        status = '';
    if (id === 'oab_ok' || id === 'lawyer_home' && cfg.step > 1 && tab === 'oab')
        status = 'approved';
    if (id === 'lawyer_validacao_da_oab' && /enviar|corrigir/i.test(v) && cfg.step < 3)
        status = '';
    if(law&&!status)x.oab_registrations=x.oab_registrations.filter(r=>r.userId!==u.id);
    if (law && status)
        x.oab_registrations = x.oab_registrations.filter(r=>r.userId!==u.id).concat([{ id: 'review-oab', userId: u.id, status, reference: '123456', submittedAt: now(), details: { 'pro-oab-number': '123456', 'pro-oab-uf': 'SE' } }]);
    const sub = (planId, status = 'active') => { const t = now(); x.subscriptions.push({ id: 'sub-' + planId, userId: u.id, planId, status, createdAt: t, validUntil: new Date(Date.now() + 30 * 86400000).toISOString() }); };
    const pay = (planId, status) => { let p = x.plan_catalog.find((r) => r.id === planId); if (!p)
        return; const pid = 'pay-' + planId; x.payments.push({ id: pid, userId: u.id, planId, status, amountCents: p.priceCents, createdAt: now(), history: [] }); query.set('payment', pid); query.set('plan', planId); };
    const student = id.startsWith('student_') || id === 'course_external' || c.studentPlan === 'active';
    const denied = id === 'student_access' || /acesso restrito|não contratado/.test(combined) || (/contratar sem plano/.test(n) && !['student_complete', 'student_home'].includes(id)) || (/plano vencido/.test(n) && id !== 'student_checkout');
    if (student && !denied && !['student_plan', 'student_checkout'].includes(id)) {
        sub('estudante');
        x.student_academic_records.push({ id: 'acad', userId: u.id, status: 'approved', reference: 'Universidade', submittedAt: now(), details: { institution: 'Universidade', course: 'Direito' } });
        x.course_access.push({ id: 'ca', userId: u.id, courseId: 'curso_demo_1', modulesCompleted: ['m1'] });
    }
    if (student) {
        if (['student_course', 'course_external'].includes(id))
            query.set('course', 'curso_demo_1');
        if (id === 'student_checkout') {
            query.set('plan', 'estudante');
            if (s === 1 || /pagamento pendente/.test(label))
                pay('estudante', 'pending');
        }
        if (id === 'student_complete') {
            pay('estudante', 'approved');
            query.delete('payment');
            query.delete('plan');
        }
        if (id === 'student_academic') {
            x.student_academic_records = x.student_academic_records.filter((r) => r.userId !== u.id);
            if (s !== 0)
                x.student_academic_records.push({ id: 'acad', userId: u.id, status: s === 1 ? 'pending' : s === 2 ? 'declined' : 'approved', reference: 'Universidade', submittedAt: now(), details: { institution: 'Universidade', course: 'Direito' } });
        }
        if (id === 'student_courses' && s === 1)
            x.course_access = [];
        if (/plano vencido/.test(n) && id === 'student_subscription')
            sub('estudante', 'expired');
        if (id === 'student_subscription' && /pagamento pendente/.test(n)) {
            x.subscriptions = x.subscriptions.filter((r) => r.userId !== u.id);
            pay('estudante', 'pending');
            query.delete('payment');
            query.delete('plan');
        }
    }
    if (law && (id.startsWith('ia_') || c.aiPlan === 'active')) {
        sub('jurisprudencia');
        if (/sem acesso|sem plano|não contratado/.test(n))
            x.subscriptions = x.subscriptions.filter((a) => a.planId !== 'jurisprudencia');
    }
    if (law && !id.startsWith('office_') && c.officeLink !== 'active')
        x.offices = x.offices.filter((o) => !o.members.includes(u.id));
    if (id === 'office_link' || id === 'office_invitation' || id === 'office_rejected' || id === 'office_create' || id === 'office_create_onboarding' || (id === 'office_home' && c.officeLink === 'suspended')) {
        x.offices = x.offices.map((o) => ({ ...o, ownerId: uid('advogado') === '000000000000000000000003' ? '000000000000000000000004' : '000000000000000000000003', members: ['000000000000000000000003'] }));
        if (!/criar escritório|cadastrar escritório/.test(n))
            x.office_invites.push({ id: 'inv-1', officeId: x.offices[0]?.id || 'office_demo', lawyerId: u.id, status: id === 'office_rejected' ? 'declined' : 'pending', createdAt: now() });
    }
    else if (id.startsWith('office_') && x.offices.length) {
        const o = x.offices[0];
        if (!o.members.includes(u.id))
            o.members.push(u.id);
        if (!/vazia/.test(n) && !o.members.includes('000000000000000000000003'))
            o.members.push('000000000000000000000003');
        query.set('member', '000000000000000000000003');
        if (id === 'office_invited')
            x.office_invites.push({ id: 'inv-1', officeId: o.id, lawyerId: '000000000000000000000004', status: 'pending', createdAt: now() });
    }
    if (law && (/atend|solicita|contato|recusa/.test(id) || ['ongoing', 'accepted', 'closed_lawyer', 'refused', 'requests_accepted', 'requests_refused', 'close_lawyer', 'contact_external'].includes(id))) {
        const r = x.solicitacoes.find((a) => a.id === 'AJ-1042');
        if (r) {
            r.advogadoId = u.id;
            query.set('request', r.id);
            if (['accepted', 'lawyer_contato_liberado', 'contact_external', 'ongoing', 'close_lawyer', 'requests_accepted'].includes(id))
                r.status = 'accepted';
            else if (id === 'closed_lawyer')
                r.status = 'closed';
            else if (['refused', 'requests_refused'].includes(id))
                r.status = 'declined';
            else
                r.status = 'pending';
        }
    }
    if (!law) {
        const r = x.solicitacoes.find((a) => a.id === 'AJ-1042');
        if (r) {
            let st = 'pending';
            if (id === 'client_request_detail')
                st = ['pending', 'accepted', 'declined', 'cancelled', 'closed', 'reviewed'][s] || 'pending';
            else if (['call_confirm', 'external_contact_notice', 'external_return', 'request_close', 'client_contacts'].includes(id))
                st = 'accepted';
            else if (id === 'experience_review')
                st = 'closed';
            else if (id === 'professional_profile')
                st = ['none', 'pending', 'accepted', 'declined'][s] || 'pending';
            if (id === 'professional_profile' && st === 'none' || id === 'contact_confirm')
                x.solicitacoes = x.solicitacoes.filter((a) => a.id !== r.id);
            else {
                r.status = st;
                r.reviewed = st === 'reviewed';
                if (r.reviewed)
                    r.review = { overall: 5, clarity: 5, responseTime: 5, comment: 'Atendimento claro e atencioso.' };
            }
            query.set('request', r.id);
            query.set('professional', r.professional.id);
        }
    }
    if (id === 'no_attend' || id === 'home_empty' || id === 'client_requests' && s === 2)
        x.solicitacoes = x.solicitacoes.filter((r) => law ? r.advogadoId !== u.id && r.professional?.id !== 'ana' : r.clienteId !== u.id);
    if (id === 'client_contacts' && s === 2)
        x.solicitacoes = x.solicitacoes.filter((r) => r.status !== 'accepted' || r.clienteId !== u.id);
    if (id === 'legal_document' || id === 'registration_legal_document') {
        query.set('legal', /privacidade/i.test(v) ? 'privacy' : 'terms');
    }
    if (id === 'map_empty')
        x.map_professionals = [];
    if (['plans', 'lawyer_assinatura', 'lawyer_historico_de_assinatura', 'lawyer_pagamento', 'student_checkout', 'student_subscription'].includes(id) && cfg.planId) {
        const plan = cfg.planId, phase = cfg.phase || 'catalog';
        x.subscriptions = x.subscriptions.filter((r) => r.userId !== u.id || r.planId !== plan);
        x.payments = x.payments.filter((r) => r.userId !== u.id || r.planId !== plan);
        query.delete('plan');
        query.delete('payment');
        if (phase === 'checkout')
            query.set('plan', plan);
        if (phase === 'payment') {
            pay(plan, 'pending');
        }
        if (['active', 'cancelled', 'academic', 'history'].includes(phase)) {
            sub(plan, phase === 'cancelled' ? 'cancelled' : phase === 'academic' ? 'pending_validation' : 'active');
            pay(plan, 'approved');
            query.delete('payment');
            query.delete('plan');
            if (plan === 'estudante' && phase === 'academic')
                x.student_academic_records = x.student_academic_records.filter((r) => r.userId !== u.id);
            if (plan === 'estudante' && phase === 'active')
                x.student_academic_records.push({ id: 'ac-plan', userId: u.id, status: 'approved', submittedAt: now() });
        }
    }
    if (id === 'support_tickets' && /vazio/.test(n)) {
        const area = x.area_cliente.find((r) => r.id === u.id);
        if (area)
            area.tickets = [];
        x.support_events = [];
    }
    if (id === 'ticket_detail' || id === 'ticket_sent') {
        if (law) {
            x.support_events.push({ id: 'SUP-1042', userId: u.id, subject: 'Acesso à conta', message: 'Solicito orientação sobre o acesso.', status: 'Em análise', at: now() });
            query.set('ticket', 'SUP-1042');
        }
        else
            query.set('ticket', 'SUP-001');
    }
    if (id === 'lawyer_agenda_semanal' && s !== 0)
        x.weekly_availability.push({ id: 'agenda1', userId: u.id, day: 1, start: '09:00', end: '12:00' });
    if (cfg.onboarding && law) {
        let ids = ['lawyer_academic', 'lawyer_professional', 'lawyer_oab', 'lawyer_areas', 'lawyer_public', 'lawyer_availability'];
        if (id === 'lawyer_review' || id === 'lawyer_onboarding_complete')
            u.demoPreferences = Object.fromEntries(ids.map(k => [k, {}]));
    }
    if (law && id === 'notifications' && s !== 1)
        x.notifications.push({ id: 'notification-review', userId: u.id, title: 'Nova solicitação', description: 'Você recebeu uma solicitação de contato.', date: now(), type: 'Solicitação', read: false, target: 'lawyer_analise_da_solicitacao', requestId: 'AJ-1042' });
    if (id === 'notifications' && s === 1) {
        x.notifications = [];
        if (!law)
            x.area_cliente.find((r) => r.id === u.id).notifications = [];
    }
    return query;
}
