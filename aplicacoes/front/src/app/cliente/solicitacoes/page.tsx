import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientRequests} from "@/app/components/AreaCliente/screens/ClientRequests";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientRequests/></Suspense>}
