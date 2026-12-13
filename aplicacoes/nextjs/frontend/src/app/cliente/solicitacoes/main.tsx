import CommercialPage from '@/app/components/CommercialPage';import RequestList from '@/app/components/RequestList';
 export default function Main(){return <CommercialPage title="Minhas solicitações" area="Cliente"><RequestList role="cliente" contactsOnly={false}/></CommercialPage>;}
