'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, Suspense } from 'react';
import { Menu, X, Scale } from 'lucide-react';

const NAV_LINKS = [
  { href: '/cours', label: 'Cours' },
  { href: '/ressources', label: 'Ressources' },
  { href: '/chat', label: 'Chat IA' },
  { href: '/exercices', label: 'Exercices' },
  { href: '/flashcards', label: 'Flashcards' },
  { href: '/stages', label: 'Stages' },
  { href: '/bibliotheque', label: 'Bibliothèque' },
];

function NavLinks({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  if (mobile) {
    return (
      <>
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                active ? 'text-blue-700 bg-blue-50' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </>
    );
  }
  return (
    <>
      {NAV_LINKS.map(({ href, label }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              active
                ? 'text-blue-700 bg-blue-50'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}

function StaticNavLinks({ mobile = false, onClose }: { mobile?: boolean; onClose?: () => void }) {
  if (mobile) {
    return (
      <>
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {label}
          </Link>
        ))}
      </>
    );
  }
  return (
    <>
      {NAV_LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="px-3 py-2 rounded-md text-sm font-medium transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-100"
        >
          {label}
        </Link>
      ))}
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg" style={{ color: '#1e3a5f' }}>
            <Scale className="w-5 h-5" style={{ color: '#2563eb' }} />
            <span>JurisAccès</span>
            <span className="text-xs font-medium px-1.5 py-0.5 rounded-full text-white ml-1" style={{ backgroundColor: '#2563eb', fontSize: '10px' }}>
              Bêta
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <Suspense fallback={<StaticNavLinks />}>
              <NavLinks />
            </Suspense>
          </div>

          {/* Dashboard button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1e3a5f' }}
            >
              Tableau de bord
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <Suspense fallback={<StaticNavLinks mobile onClose={() => setOpen(false)} />}>
            <NavLinks mobile onClose={() => setOpen(false)} />
          </Suspense>
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-white mt-2"
            style={{ backgroundColor: '#1e3a5f' }}
          >
            Tableau de bord
          </Link>
        </div>
      )}
    </nav>
  );
}
