'use client';

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';

export default function AuthButtons() {
  const { isSignedIn } = useUser();
  if (isSignedIn) {
    return <UserButton />;
  }
  return (
    <div className="flex items-center gap-2">
      <SignInButton mode="modal">
        <button className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors">
          Connexion
        </button>
      </SignInButton>
      <SignUpButton mode="modal">
        <button className="px-3 py-1.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90" style={{ backgroundColor: '#1e3a5f' }}>
          Créer un compte
        </button>
      </SignUpButton>
    </div>
  );
}
