import CommercialPage from '@/app/components/CommercialPage';import RequestList from '@/app/components/RequestList';
 export default function Main(){return <CommercialPage title="Atendimentos" area="Advogado"><RequestList role="advogado" contactsOnly={false}/></CommercialPage>;}
