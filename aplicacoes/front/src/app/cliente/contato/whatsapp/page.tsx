import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ExternalContactNotice} from "@/app/components/AreaCliente/screens/ExternalContactNotice";
export default function Page(){return <Suspense fallback={<Loading/>}><ExternalContactNotice/></Suspense>}
