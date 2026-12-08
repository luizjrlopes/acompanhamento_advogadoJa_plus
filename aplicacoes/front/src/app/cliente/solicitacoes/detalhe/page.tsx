import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientRequestDetail} from "@/app/components/AreaCliente/screens/ClientRequestDetail";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientRequestDetail/></Suspense>}
