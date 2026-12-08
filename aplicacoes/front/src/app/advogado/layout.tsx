'use client';
import type { ReactNode } from 'react';
import { withRoleAuth } from '@/app/withAuth';
import {
  AccountProvider,
  AccountLayout,
} from '@/app/components/Jornadas/AccountLayout';
function Layout({ children }: { children: ReactNode }) {
  return (
    <AccountProvider perfil="advogado">
      <AccountLayout perfil="advogado">{children}</AccountLayout>
    </AccountProvider>
  );
}
export default withRoleAuth(Layout, ['advogado']);
