import MainContainer from '@/app/components/layouts/MainContainer';import RequestList from '@/app/components/RequestList';
 export default function Main(){return <MainContainer postHome title="Atendimentos" variant="list"><RequestList role="advogado" contactsOnly={false}/></MainContainer>;}
