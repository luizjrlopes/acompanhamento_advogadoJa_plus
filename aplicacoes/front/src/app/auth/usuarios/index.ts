import api from '@/app/services/api';
import type {Draft,User} from '@/app/_types/usuarios';
export async function login(email:string,password:string){return (await api.post<{user:User}>('/api/usuarios/login',{email,password})).data.user;}
export async function register(draft:Draft){return (await api.post('/api/usuarios/cadastro',draft)).data;}
export async function me(){return (await api.get<{user:User}>('/api/usuarios/me')).data.user;}
export async function logout(){await api.post('/api/usuarios/logout');}
export async function recover(email:string){await api.post('/api/usuarios/esqueceu-senha',{email});}
export async function reset(token:string,password:string){await api.post('/api/usuarios/redefinir-senha',{token,password});}

export async function resendConfirmation(email:string,password:string){return (await api.post('/api/usuarios/reenviar-confirmacao',{email,password})).data;}
export async function confirmEmail(token:string){return (await api.post('/api/usuarios/confirmar-email',{token})).data;}
