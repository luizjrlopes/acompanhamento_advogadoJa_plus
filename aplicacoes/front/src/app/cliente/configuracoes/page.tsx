import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientSettings} from "@/app/components/AreaCliente/screens/ClientSettings";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientSettings/></Suspense>}
