import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ProfessionalProfile} from "@/app/components/AreaCliente/screens/ProfessionalProfile";
export default function Page(){return <Suspense fallback={<Loading/>}><ProfessionalProfile/></Suspense>}
