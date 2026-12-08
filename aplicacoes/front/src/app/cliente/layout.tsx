'use client';
import type { ReactNode } from 'react';
import { withRoleAuth } from '@/app/withAuth';
import { ClientAreaProvider } from '@/app/components/AreaCliente/ClientAreaProvider';
import { ClientPageLayout } from '@/app/components/AreaCliente/ClientPageLayout';
import { AccountProvider } from '@/app/components/Jornadas/AccountLayout';
function Layout({ children }: { children: ReactNode }) {
  return (
    <AccountProvider perfil="cliente">
      <ClientAreaProvider>
        <ClientPageLayout>{children}</ClientPageLayout>
      </ClientAreaProvider>
    </AccountProvider>
  );
}
export default withRoleAuth(Layout, ['cliente']);
