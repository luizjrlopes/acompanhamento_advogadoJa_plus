import {routes} from "@/app/utils/routes";
export const clientMenu = [
  {label:"Início", path:routes.client_home, icon:"M3 11.5 12 4l9 7.5M5 10v10h14V10M9 20v-6h6v6"},
  {label:"Minhas solicitações", path:routes.client_requests, icon:"M8 4h8M6 6h12v15H6zM9 11h6M9 15h6"},
  {label:"Contatos liberados", path:routes.client_contacts, icon:"M5 12l4 4L19 6M4 4h16v16H4z"},
  {label:"Meu perfil", path:routes.client_profile, icon:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87"},
  {label:"Configurações", path:routes.client_settings, icon:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"},
];
