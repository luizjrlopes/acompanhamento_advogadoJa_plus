import {Suspense} from "react";
import Loading from "@/app/Loading";
import {ExperienceReview} from "@/app/components/AreaCliente/screens/ExperienceReview";
export default function Page(){return <Suspense fallback={<Loading/>}><ExperienceReview/></Suspense>}
