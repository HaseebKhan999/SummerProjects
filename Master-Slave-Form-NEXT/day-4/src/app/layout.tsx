import type { Metadata } from 'next';
import '@/app/globals.css';
import '@/styles/newrecord.css';
import QueryProvider from '@/providers/QueryProvider';

export const metadata: Metadata = {
  title: 'CRM',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}