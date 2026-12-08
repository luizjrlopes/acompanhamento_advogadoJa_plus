import {Suspense} from "react";
import Loading from "@/app/Loading";
import {RequestClose} from "@/app/components/AreaCliente/screens/RequestClose";
export default function Page(){return <Suspense fallback={<Loading/>}><RequestClose/></Suspense>}
