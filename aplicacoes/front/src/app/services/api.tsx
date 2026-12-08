import {centralPath} from '../utils/deployPaths';
import axios, {AxiosError, type AxiosAdapter} from 'axios';
// Transport local: mantém os contratos HTTP, sem fetch de API externa.
const mockAdapter:AxiosAdapter=async config=>{
  if(typeof window==='undefined')throw new AxiosError('Mock disponível somente no navegador.','ERR_NOT_SUPPORT',config);
  const {browserMock,MockError}=await import('./_mock/runtime.mjs');
  const makeResponse=(status:number,data:unknown)=>({status,statusText:String(status),data,headers:{},config});
  try{
    const body=typeof config.data==='string'?JSON.parse(config.data):config.data??{};
    const response=await browserMock({base:centralPath('/dados/aplicacoes/')}).handle(config.method??'GET',config.url??'',body);
    return makeResponse(response.status,response.data);
  }catch(error){
    const status=error instanceof MockError?error.status:503;
    const message=error instanceof Error?error.message:'Não foi possível concluir a operação.';
    throw new AxiosError(message,'ERR_BAD_RESPONSE',config,undefined,makeResponse(status,{message,code:error instanceof MockError?error.code:'MOCK_UNAVAILABLE'}));
  }
};
const api=axios.create({baseURL:'/',adapter:mockAdapter,timeout:15000});
export function apiError(error:unknown){return axios.isAxiosError(error)?(error.response?.data?.message||error.message||'Não foi possível concluir a operação.'):error instanceof Error?error.message:'Erro inesperado.';}
export default api;
