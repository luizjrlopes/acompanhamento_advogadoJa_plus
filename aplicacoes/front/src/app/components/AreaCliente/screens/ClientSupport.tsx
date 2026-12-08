'use client';
import {Main,Card,Go} from '../ui';
import {routes} from '@/app/utils/routes';
export function ClientSupport(){return <Main><h2>Suporte</h2><p className="ajc-muted">Ajuda e contato com a plataforma.</p><Go to={routes.client_settings}>← Configurações</Go><Card><Go to={routes.support_help}>Central de ajuda ›</Go><p className="ajc-muted">Perguntas frequentes e orientações.</p><Go to={routes.support_contact}>Falar com o suporte ›</Go><p className="ajc-muted">Envie uma dúvida, problema ou relato.</p><Go to={routes.support_tickets}>Meus chamados ›</Go><p className="ajc-muted">Acompanhe solicitações já enviadas.</p></Card></Main>}
