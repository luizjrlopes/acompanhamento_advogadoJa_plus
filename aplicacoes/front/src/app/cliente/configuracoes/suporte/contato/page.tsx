import {Suspense} from "react";
import Loading from "@/app/Loading";
import {SupportContact} from "@/app/components/AreaCliente/screens/SupportContact";
export default function Page(){return <Suspense fallback={<Loading/>}><SupportContact/></Suspense>}
