import {Suspense} from "react";
import Loading from "@/app/Loading";
import {SupportHelp} from "@/app/components/AreaCliente/screens/SupportHelp";
export default function Page(){return <Suspense fallback={<Loading/>}><SupportHelp/></Suspense>}
