import MainContainer from '@/app/components/layouts/MainContainer';import RequestList from '@/app/components/RequestList';
 export default function Main(){return <MainContainer title="Minhas solicitações" variant="list"><RequestList role="cliente" contactsOnly={false}/></MainContainer>;}
