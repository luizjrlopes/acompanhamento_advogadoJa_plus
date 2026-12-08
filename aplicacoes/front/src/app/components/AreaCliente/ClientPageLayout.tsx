'use client';
import { type ReactNode } from 'react';
import { AccountLayout } from '@/app/components/Jornadas/AccountLayout';
import { useClientArea } from './ClientAreaProvider';
export function ClientPageLayout({ children }: { children: ReactNode }) {
  const { area, error, notice, clear, refresh } = useClientArea();
  return (
    <AccountLayout
      perfil="cliente"
      clientReady={!!area || !!error}
      clientNotifications={area?.notifications.filter((n) => !n.read).length}
      clientError={
        error || notice ? (
          <div className="ajc-main" role={error ? 'alert' : 'status'}>
            {error || notice}{' '}
            <button
              className="ajc-btn"
              onClick={() => {
                clear();
                if (!area) void refresh();
              }}
            >
              {area ? 'Fechar' : 'Tentar novamente'}
            </button>
          </div>
        ) : null
      }
    >
      {area ? children : null}
    </AccountLayout>
  );
}
