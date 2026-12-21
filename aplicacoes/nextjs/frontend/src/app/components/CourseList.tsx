'use client';
import {useCallback,useState} from 'react';
import {commercialGateway} from '../auth/comercial';
import {useRemoteData} from '../hooks/useRemoteData';
import RemoteStatus from './RemoteStatus';
import {Field,Input} from '../styles/forms';
import {CourseGrid,CourseCard,CourseTag,CourseCardLink,EducationPanel,EducationLink} from '../styles/education';

export default function CourseList({accessibleOnly=false}:{accessibleOnly?:boolean}){
  const remote=useRemoteData(useCallback(()=>commercialGateway().courses(),[]));
  const [query,setQuery]=useState('');
  const available=remote.data?.filter(c=>!accessibleOnly||c.accessible);
  const list=available?.filter(c=>c.name.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR')));
  const accessEmpty=accessibleOnly&&available?.length===0&&!query.trim();
  return <>
    <Field>Buscar curso<Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite o nome do curso"/></Field>
    <RemoteStatus {...remote}/>
    {list&&list.length>0&&<CourseGrid>{list.map(c=><CourseCard key={c.id}>
      <CourseTag>{c.accessible?'Acesso disponível':'Conheça o curso'}</CourseTag>
      <h3>{c.name}</h3><p>{c.description}</p>
      <CourseCardLink href={'/estudante/curso?id='+encodeURIComponent(c.id)}>Ver detalhes →</CourseCardLink>
    </CourseCard>)}</CourseGrid>}
    {list?.length===0&&<EducationPanel><h2>{accessEmpty?'Nenhum curso disponível no momento':'Nenhum curso encontrado'}</h2><p>{accessEmpty?'Seus cursos disponíveis aparecem aqui quando a validação acadêmica e o plano Estudante estiverem ativos.':'Experimente outro termo de busca.'}</p>{accessEmpty&&<EducationLink href="/planos">Ver plano Estudante →</EducationLink>}</EducationPanel>}
  </>;
}
