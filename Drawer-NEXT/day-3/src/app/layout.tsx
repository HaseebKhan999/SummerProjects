import type { Metadata } from 'next';
import '@/app/globals.css';
import '@/styles/newrecord.css';


export const metadata: Metadata = {
  title: 'CRM',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
            {children}
      </body>
    </html>
  );
}