import {Suspense} from "react";
import Loading from "@/app/Loading";
import {Notifications} from "@/app/components/AreaCliente/screens/Notifications";
export default function Page(){return <Suspense fallback={<Loading/>}><Notifications/></Suspense>}
