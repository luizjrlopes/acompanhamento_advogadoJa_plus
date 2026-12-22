'use client';

import {useRouter} from 'next/navigation';
import {useState,type FormEvent} from 'react';
import PublicPage from '@/app/components/PublicPage';
import PasswordField from '@/app/components/PasswordField';
import {Card,Form,Field,Input,Select,Button,Secondary,Notice} from '@/app/styles/forms';
import {useRegistrationDraft} from '@/app/store/RegistrationDraft';
import {maskCpf,maskCep,maskPhone,fieldError,validPassword} from '@/app/utils/identityValidation';

const personalFields=[['name','Nome'],['middleName','Nome do meio'],['surname','Sobrenome'],['socialName','Nome social'],['cpf','CPF'],['birthday','Data de nascimento']] as const;
const contactFields=[['email','E-mail'],['phoneE164','Telefone com DDI']] as const;
const addressFields=[['zipCode','CEP/código postal'],['address','Logradouro'],['addressNumber','Número'],['complement','Complemento'],['neighborhood','Bairro'],['city','Cidade']] as const;
const fields=[...personalFields,...contactFields,...addressFields];
const optional=['middleName','socialName','complement'];

export default function Main(){
  const router=useRouter();
  const {draft,save,password,setPassword,photo,setPhoto}=useRegistrationDraft();
  const social=draft.social==='true';
  const brazil=draft.country?.trim().toLowerCase()==='brasil';
  const [confirmation,setConfirmation]=useState('');
  const [error,setError]=useState('');

  function renderField([key,label]:(typeof fields)[number]){
    return <Field key={key}>{label}<Input
      required={!optional.includes(key)&&(key!=='neighborhood'||brazil)}
      type={key==='birthday'?'date':key==='email'?'email':key==='phoneE164'?'tel':'text'}
      value={draft[key]||''}
      onChange={e=>save({[key]:key==='cpf'?maskCpf(e.target.value):key==='zipCode'&&brazil?maskCep(e.target.value):key==='phoneE164'?maskPhone(e.target.value):e.target.value})}
    /></Field>;
  }

  function continueToReview(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!draft.accountType){router.push('/cadastro/tipo-conta');return;}
    for(const [key] of fields){
      const message=key==='zipCode'&&!brazil?'':fieldError(key,draft[key]||'');
      if(message){setError(message);return;}
    }
    if((!social||password)&&!validPassword(password)){setError('Senha: mínimo de oito caracteres e máximo de 72 bytes.');return;}
    if(password!==confirmation){setError('As senhas devem coincidir.');return;}
    setError('');
    router.push('/cadastro/revisao');
  }

  return <PublicPage layoutB compactHeader title="Dados pessoais"><Card><Form onSubmit={continueToReview}>
    <h2>Identificação</h2>
    {personalFields.map(renderField)}
    <Field>Gênero<Select value={draft.gender||''} onChange={e=>save({gender:e.target.value})}><option value="">Selecione</option>{['Feminino','Masculino','Outro','Prefiro não informar'].map(v=><option key={v}>{v}</option>)}</Select></Field>
    <Field>Estado civil<Input value={draft.maritalStatus||''} onChange={e=>save({maritalStatus:e.target.value})}/></Field>
    <strong>Contato</strong>
    {contactFields.map(renderField)}
    <strong>Endereço</strong>
    <Field>País<Input required value={draft.country||''} onChange={e=>save({country:e.target.value})}/></Field>
    {addressFields.map(renderField)}
    <Field>UF/região{brazil?<Select required value={draft.uf||''} onChange={e=>save({uf:e.target.value})}><option value="">Selecione</option>{'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ').map(v=><option key={v}>{v}</option>)}</Select>:<Input required value={draft.uf||''} onChange={e=>save({uf:e.target.value})}/>}</Field>
    <Field>Foto de perfil (opcional · JPG ou PNG)<Input type="file" accept="image/jpeg,image/png" onChange={e=>{const file=e.target.files?.[0]||null;if(file&&(!['image/jpeg','image/png'].includes(file.type)||file.size>1048576)){setError('Selecione JPG ou PNG de até 1 MB.');e.target.value='';return;}setPhoto(file);}}/>{photo?.name}</Field>
    <h2>Acesso e segurança</h2>
    <PasswordField label={social?'Senha (opcional)':'Senha'} value={password} onChange={setPassword} required={!social}/>
    <PasswordField label={social?'Confirmar senha (opcional)':'Confirmar senha'} value={confirmation} onChange={setConfirmation} required={!social}/>
    {error&&<Notice role="alert">{error}</Notice>}
    <Button>Continuar</Button>
    <Secondary type="button" onClick={()=>router.push('/cadastro/tipo-conta')}>Voltar</Secondary>
  </Form></Card></PublicPage>;
}
