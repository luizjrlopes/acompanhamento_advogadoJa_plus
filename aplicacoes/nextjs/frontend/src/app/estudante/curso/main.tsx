'use client';
import {Suspense,useCallback,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {uniqueQueryValue,validResourceId} from '@/app/lib/navigation';
import MainContainer from '@/app/components/layouts/MainContainer';
import RemoteStatus from '@/app/components/RemoteStatus';
import {commercialGateway} from '@/app/auth/comercial';
import {useRemoteData} from '@/app/hooks/useRemoteData';
import {useAsyncAction} from '@/app/hooks/useAsyncAction';
import {Notice} from '@/app/styles/forms';
import {EducationPanel,HandoffPanel,EducationEyebrow,EducationDivider,EducationButton,EducationLink,ExternalLink} from '@/app/styles/education';

export default function Main(){return <Suspense fallback={<p>Carregando...</p>}><Course/></Suspense>}

function Course(){
  const id=uniqueQueryValue(useSearchParams(),'id')||'';
  const remote=useRemoteData(useCallback(()=>validResourceId(id)?commercialGateway().course(id):Promise.reject(new Error('Identificador inválido.')),[id]));
  const action=useAsyncAction();
  const [accessUrl,setAccessUrl]=useState<string|null>(null);
  const [requested,setRequested]=useState(false);
  const c=remote.data;
  return <MainContainer postHome title="Detalhes do curso" variant="detail">
    <RemoteStatus {...remote}/>
    {c&&<>
      <EducationPanel>
        <EducationEyebrow>Curso · The Members</EducationEyebrow>
        <h2>{c.name}</h2><p>{c.description}</p>
      </EducationPanel>
      <HandoffPanel>
        <h3>Continue na The Members</h3>
        <p>As aulas, os materiais, os módulos e o progresso deste curso ficam na plataforma The Members.</p>
        <EducationDivider/>
        {c.accessible?<>
          <p>Seu acesso está disponível. Solicite o endereço para continuar na plataforma de cursos.</p>
          <EducationButton disabled={action.busy} onClick={()=>void action.run(async()=>{
            setRequested(false);setAccessUrl(null);
            const result=await commercialGateway().accessCourse(c.id);
            if(!result.accessGranted||!result.simulated)throw new Error('Acesso não confirmado');
            if(result.url){const url=new URL(result.url);if(url.protocol!=='https:'||url.username||url.password)throw new Error('Endereço inválido');setAccessUrl(url.href);}
            setRequested(true);
          })}>{action.busy?'Preparando acesso...':'Preparar acesso à The Members'}</EducationButton>
          {accessUrl&&<ExternalLink href={accessUrl} target="_blank" rel="noopener noreferrer">Abrir The Members ↗</ExternalLink>}
          {requested&&!accessUrl&&<p role="status">Acesso simulado confirmado. O endereço externo ainda não está configurado neste ambiente.</p>}
        </>:<>
          <p>Para acessar o curso, é preciso ter validação acadêmica e um plano Estudante ativo.</p>
          <EducationLink href="/planos">Ver plano Estudante →</EducationLink>
        </>}
        {action.error&&<Notice role="alert">{action.error}</Notice>}
      </HandoffPanel>
    </>}
  </MainContainer>;
}
