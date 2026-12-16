import { SignIn } from '@clerk/nextjs';
import { Suspense } from 'react';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <Suspense fallback={<div className="w-96 h-64 bg-white rounded-xl animate-pulse" />}>
        <SignIn />
      </Suspense>
    </div>
  );
}
