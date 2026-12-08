import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientContacts} from "@/app/components/AreaCliente/screens/ClientContacts";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientContacts/></Suspense>}
