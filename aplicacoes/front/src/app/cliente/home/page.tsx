import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientHome} from "@/app/components/AreaCliente/screens/ClientHome";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientHome/></Suspense>}
