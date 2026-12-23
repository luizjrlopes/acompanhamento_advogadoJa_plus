import MainContainer from '@/app/components/layouts/MainContainer';import RequestList from '@/app/components/RequestList';
 export default function Main(){return <MainContainer postHome title="Contatos liberados" variant="list"><RequestList role="cliente" contactsOnly={true}/></MainContainer>;}
