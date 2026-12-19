'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { X, Eye, EyeOff } from 'lucide-react';

type Mode = 'login' | 'signup';

interface AuthModalProps {
  defaultMode?: Mode;
  onClose: () => void;
}

export default function AuthModal({ defaultMode = 'login', onClose }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailConfirm, setEmailConfirm] = useState('');

  const supabase = createClient();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!emailRegex.test(email)) {
      setError("L'adresse email n'est pas valide (ex. : prenom@domaine.fr).");
      return;
    }
    if (mode === 'signup') {
      if (email !== emailConfirm) {
        setError('Les deux adresses email ne correspondent pas.');
        return;
      }
      if (password.length < 6) {
        setError('Le mot de passe doit contenir au moins 6 caractères.');
        return;
      }
    }

    setLoading(true);
    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) { setError(error.message); setLoading(false); return; }
      setDone(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setError('Email ou mot de passe incorrect.'); setLoading(false); return; }
      onClose();
      window.location.reload();
    }
    setLoading(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-8 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
          <X className="w-5 h-5" />
        </button>

        {done ? (
          <div className="text-center space-y-3">
            <div className="text-3xl">📬</div>
            <h2 className="font-bold text-lg text-slate-800">Vérifiez vos emails</h2>
            <p className="text-sm text-slate-600">Un lien de confirmation a été envoyé à <strong>{email}</strong>. Cliquez dessus pour activer votre compte.</p>
            <button onClick={onClose} className="mt-4 w-full py-2 rounded-lg text-sm font-medium text-white" style={{ backgroundColor: '#1e3a5f' }}>Fermer</button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              {mode === 'login' ? 'Se connecter' : 'Créer un compte'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value.trim())}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="votre@email.fr"
                  autoComplete="email"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Confirmer l'email</label>
                  <input
                    type="text"
                    required
                    value={emailConfirm}
                    onChange={e => setEmailConfirm(e.target.value.trim())}
                    className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      emailConfirm && emailConfirm !== email ? 'border-red-400' : 'border-slate-300'
                    }`}
                    placeholder="votre@email.fr"
                    autoComplete="off"
                  />
                  {emailConfirm && emailConfirm !== email && (
                    <p className="text-xs text-red-500 mt-1">Les adresses ne correspondent pas.</p>
                  )}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={mode === 'signup' ? '6 caractères minimum' : '••••••••'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-lg text-sm font-semibold text-white disabled:opacity-50"
                style={{ backgroundColor: '#1e3a5f' }}
              >
                {loading ? 'Chargement…' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
              </button>
            </form>
            <p className="mt-4 text-center text-sm text-slate-500">
              {mode === 'login' ? (
                <>Pas encore de compte ?{' '}
                  <button onClick={() => { setMode('signup'); setError(''); setEmailConfirm(''); }} className="text-blue-600 font-medium hover:underline">S'inscrire</button>
                </>
              ) : (
                <>Déjà un compte ?{' '}
                  <button onClick={() => { setMode('login'); setError(''); setEmailConfirm(''); }} className="text-blue-600 font-medium hover:underline">Se connecter</button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
