'use client';
import {useCallback,useContext,useEffect,useState} from 'react';
import Link from 'next/link';
import MainContainer from '@/app/components/layouts/MainContainer';
import ChannelSelection from '@/app/components/ChannelSelection';
import ClientContactPreferences,{contactFieldError,type ClientContactDraft} from '@/app/components/ClientContactPreferences';
import RemoteStatus from '@/app/components/RemoteStatus';
import Context from '@/app/store/Context';
import {accountGateway,type Preferences} from '@/app/auth/conta';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Field,Input,Button,Notice} from '@/app/styles/forms';

const contactValue=(value:Preferences):ClientContactDraft=>({channels:value.channels,periods:value.periods??[],whatsappNumber:value.whatsappNumber??'',contactEmail:value.contactEmail??''});
export default function Main(){
  const session=useContext(Context);
  const isClient=session.user?.roles.includes('Cliente')===true;
  const load=useCallback(()=>accountGateway().preferences(),[]);
  const remote=useRemoteData(load);
  const [draft,setDraft]=useState<Preferences>();
  const [saved,setSaved]=useState(false);
  const [formError,setFormError]=useState('');
  const action=useAsyncAction();
  useEffect(()=>{if(remote.data)setDraft(remote.data);},[remote.data]);
  const dirty=!!draft&&JSON.stringify(draft)!==JSON.stringify(remote.data);
  useEffect(()=>{const handler=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',handler);return()=>window.removeEventListener('beforeunload',handler);},[dirty]);
  function update(patch:Partial<Preferences>){setSaved(false);setFormError('');setDraft(old=>old?{...old,...patch}:old);}
  function save(){
    const previous=remote.data;
    if(!draft||!previous)return;
    if(isClient){const error=contactFieldError(contactValue(draft));if(error){setFormError(error);return;}}
    void action.run(async()=>{
      const next=isClient?{...draft,time:(draft.periods??[]).join(', ')}:draft;
      const patch:Partial<Preferences>={};
      for(const key of ['channels','time','periods','whatsappNumber','contactEmail','notifications','location','marketing'] as const){
        if(JSON.stringify(previous[key])!==JSON.stringify(next[key]))Object.assign(patch,{[key]:next[key]});
      }
      remote.setData(await accountGateway().savePreferences(patch));
      setSaved(true);
    });
  }
  return <MainContainer postHome title="Configurações" variant="form"><RemoteStatus {...remote}/>{draft&&<>
    <Card>{isClient?<ClientContactPreferences value={contactValue(draft)} onChange={update}/>:<><h2>Preferências de contato</h2><p>Defina como prefere receber contatos e comunicações.</p><ChannelSelection value={draft.channels} onChange={channels=>update({channels})}/><Field>Melhor horário<Input value={draft.time} placeholder="Ex.: 18h às 21h" onChange={e=>update({time:e.target.value})}/></Field><p>Os dados de contato só são compartilhados após o aceite e a escolha de canais em comum.</p></>}</Card>
    <Card><h2>Consentimentos</h2>{([['notifications','Notificações operacionais'],['location','Localização pontual'],['marketing','Comunicações promocionais']] as const).map(([key,label])=><Field key={key}><span><input type="checkbox" checked={draft[key]} onChange={e=>update({[key]:e.target.checked})}/> {label}</span></Field>)}<p>Comunicações essenciais permanecem disponíveis.</p></Card>
    <Button disabled={!dirty||action.busy} onClick={save}>Salvar preferências</Button>{saved&&<p role="status">Preferências salvas.</p>}{formError&&<Notice role="alert">{formError}</Notice>}{action.error&&<Notice role="alert">{action.error}</Notice>}
  </>}<Card><h2>Termos e privacidade</h2><Link href="/cadastro/documento-legal?tipo=termos">Termos de uso ›</Link><Link href="/cadastro/documento-legal?tipo=privacidade">Política de privacidade ›</Link><Link href="/conta/suporte" onClick={e=>{if(dirty&&!confirm('Descartar alterações não salvas?'))e.preventDefault();}}>Suporte ›</Link></Card></MainContainer>;
}
