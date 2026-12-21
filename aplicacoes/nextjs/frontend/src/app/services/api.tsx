import axios from 'axios';

const mockUrl = process.env.NEXT_PUBLIC_MOCK_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:3003' : undefined);
const mode = process.env.NEXT_PUBLIC_API_MODE || 'backend';
export const api = axios.create({ timeout: 90000, withCredentials: true });
api.interceptors.request.use(config => {
  if (!['mock','backend'].includes(mode)) throw new Error('Modo de API inválido.');
  if (mode === 'backend') { config.baseURL = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:3002'; return config; }
  if (process.env.NODE_ENV !== 'development' && process.env.NEXT_PUBLIC_APP_ENV !== 'homologation') throw new Error('Simulação Mock disponível apenas em desenvolvimento ou homologação.');
  if (!mockUrl) throw new Error('Configure NEXT_PUBLIC_MOCK_API_URL para acessar o Mock.');
  config.baseURL = mockUrl;
  return config;
});
api.interceptors.response.use(response=>response,error=>{
  if(error?.response?.status===401&&error.config?.url!=='/v1/session'&&typeof window!=='undefined'){
    window.dispatchEvent(new Event('aj-session-changed'));
  }
  return Promise.reject(error);
});
export default api;
