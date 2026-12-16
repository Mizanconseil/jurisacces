import { SignUp } from '@clerk/nextjs';
import { Suspense } from 'react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <Suspense fallback={<div className="w-96 h-72 bg-white rounded-xl animate-pulse" />}>
        <SignUp />
      </Suspense>
    </div>
  );
}
