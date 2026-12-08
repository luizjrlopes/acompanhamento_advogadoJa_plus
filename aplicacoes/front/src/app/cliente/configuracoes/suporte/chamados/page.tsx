import {Suspense} from "react";
import Loading from "@/app/Loading";
import {SupportTickets} from "@/app/components/AreaCliente/screens/SupportTickets";
export default function Page(){return <Suspense fallback={<Loading/>}><SupportTickets/></Suspense>}
