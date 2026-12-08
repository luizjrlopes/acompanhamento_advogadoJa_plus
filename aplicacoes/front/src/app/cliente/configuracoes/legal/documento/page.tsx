import {Suspense} from "react";
import Loading from "@/app/Loading";
import {LegalDocument} from "@/app/components/AreaCliente/screens/LegalDocument";
export default function Page(){return <Suspense fallback={<Loading/>}><LegalDocument/></Suspense>}
