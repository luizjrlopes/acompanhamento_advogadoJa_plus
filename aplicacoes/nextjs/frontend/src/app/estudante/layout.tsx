'use client';
import {useContext,type ReactNode} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import Context from '../store/Context';
import CommercialShell from '../components/layouts/CommercialShell';
import AreaGuard from '../components/AreaGuard';

export default function Layout({children}:{children:ReactNode}){
  const session=useContext(Context);
  const pathname=usePathname();
  const studentAccess=session.user?.studentAccess===true;
  const academicSetup=pathname==='/estudante/dados-academicos';
  return <AreaGuard><CommercialShell area={studentAccess?'Estudante':undefined}>
    {studentAccess||academicSetup?children:<p role="alert">O acesso à Área Estudante depende de um plano ativo. <Link href="/planos">Ver planos</Link></p>}
  </CommercialShell></AreaGuard>;
}
