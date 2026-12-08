 'use client';
import {useEffect} from 'react';import {useRouter} from 'next/navigation';import {routes} from '@/app/utils/routes';import Loading from '@/app/Loading';
export default function Page(){const router=useRouter();useEffect(()=>router.replace(routes.identification),[router]);return <Loading/>;}
