import axios from 'axios';
export type ApiMode = 'mock' | 'backend';
const configuredMode = process.env.NEXT_PUBLIC_API_MODE || 'mock';
const urls = { mock: process.env.NEXT_PUBLIC_MOCK_API_URL || 'http://localhost:3003', backend: process.env.NEXT_PUBLIC_BACKEND_API_URL };
export const api = axios.create({timeout:15000,withCredentials:true});
api.interceptors.request.use(config => {
  if(configuredMode !== 'mock' && configuredMode !== 'backend') throw new Error('Modo de API inválido.');
  const baseURL = urls[configuredMode];
  if(!baseURL) throw new Error('API não configurada.');
  config.baseURL = baseURL;
  return config;
});
export default api;
