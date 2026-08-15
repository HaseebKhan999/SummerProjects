import type { Metadata } from 'next';
import '@/app/globals.css';
import QueryProvider from '@/providers/QueryProvider';
import AppShell      from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'CRM',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AppShell>
            {children}
          </AppShell>
        </QueryProvider>
      </body>
    </html>
  );
}