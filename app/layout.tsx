import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { ClerkProvider } from '@clerk/nextjs';
import { frFR } from '@clerk/localizations';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'JurisAccès — Formation juridique accessible',
  description:
    'La plateforme de préparation juridique qui lutte contre les disparités financières. Chat IA ancré sur les référentiels officiels, exercices, flashcards, réseau et stages.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider localization={frFR}>
      <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
        <body className="min-h-screen flex flex-col bg-white">
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
            © 2026 JurisAccès — Formation juridique accessible à tous ·{' '}
            <a href="https://www.legifrance.gouv.fr/" target="_blank" rel="noreferrer" className="underline">
              Légifrance
            </a>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
