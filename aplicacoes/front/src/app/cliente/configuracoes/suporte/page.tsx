import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientSupport} from "@/app/components/AreaCliente/screens/ClientSupport";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientSupport/></Suspense>}
