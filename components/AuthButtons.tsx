'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import dynamic from 'next/dynamic';

const AuthModal = dynamic(() => import('./AuthModal'), { ssr: false });

type Modal = 'login' | 'signup' | null;

export default function AuthButtons() {
  const [modal, setModal] = useState<Modal>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  if (loading) return null;

  if (email) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 hidden lg:block">{email}</span>
        <button
          onClick={signOut}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-50"
        >
          Déconnexion
        </button>
      </div>
    );
  }

  return (
    <>
      {modal && <AuthModal defaultMode={modal} onClose={() => setModal(null)} />}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setModal('login')}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-50"
        >
          Connexion
        </button>
        <button
          onClick={() => setModal('signup')}
          className="px-3 py-1.5 rounded-md text-sm font-medium text-white"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          Créer un compte
        </button>
      </div>
    </>
  );
}
