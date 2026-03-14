import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Door Lock Integration System - RFID Access Control',
  description: 'Modern dashboard for RFID door lock access control system for churches and study programs',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
