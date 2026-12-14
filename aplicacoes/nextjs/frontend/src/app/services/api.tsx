import axios from 'axios';

const mockUrl = process.env.NEXT_PUBLIC_MOCK_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:3003' : undefined);
const mode = process.env.NEXT_PUBLIC_API_MODE || 'mock';
export const api = axios.create({ timeout: 90000, withCredentials: true });
api.interceptors.request.use(config => {
  if (mode !== 'mock') throw new Error('Nesta fase apenas a API Mock está disponível.');
  if (!mockUrl) throw new Error('Configure NEXT_PUBLIC_MOCK_API_URL para acessar o Mock.');
  config.baseURL = mockUrl;
  return config;
});
export default api;
