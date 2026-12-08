import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ClientProfile} from "@/app/components/AreaCliente/screens/ClientProfile";
export default function Page(){return <Suspense fallback={<Loading/>}><ClientProfile/></Suspense>}
