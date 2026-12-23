'use client';
import {useState} from 'react';import {useRouter} from 'next/navigation';
import MainContainer from '@/app/components/layouts/MainContainer';
import OfficeAddressFields,{emptyOfficeAddress} from '@/app/components/OfficeAddressFields';
import type {OfficeAddress} from '@/app/auth/comercial';
import {extendedCommercial as service} from '@/app/auth/comercial/extended';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Card,Field,Input,Select,Form,Button,Notice} from '@/app/styles/forms';
export default function Main(){
 const [name,setName]=useState(''),[modality,setModality]=useState('Digital'),[cnpj,setCnpj]=useState(''),[address,setAddress]=useState<OfficeAddress>(emptyOfficeAddress);
 const action=useAsyncAction(),router=useRouter();
 return <MainContainer postHome title="Criar escritório" variant="form"><Card><p>Você será o proprietário responsável. Contatos institucionais podem ser adicionados e confirmados depois da criação.</p><Form onSubmit={e=>{e.preventDefault();void action.run(async()=>{await service.createOffice({name:name.trim(),modality,cnpj,address:modality==='Físico'?address:null});router.push('/escritorio');});}}><Field>Nome<Input required maxLength={200} value={name} onChange={e=>setName(e.target.value)}/></Field><Field>Modalidade<Select value={modality} onChange={e=>setModality(e.target.value)}><option>Digital</option><option>Físico</option></Select></Field><Field>CNPJ opcional<Input inputMode="numeric" value={cnpj} onChange={e=>setCnpj(e.target.value)}/></Field>{modality==='Físico'&&<OfficeAddressFields value={address} onChange={setAddress} required/>}<Button disabled={action.busy||!name.trim()}>Criar escritório</Button></Form>{action.error&&<Notice>{action.error}</Notice>}</Card></MainContainer>;
}
