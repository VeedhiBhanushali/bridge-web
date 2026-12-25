'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { ArrowRight } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { syncUserToFirestore } from '@/lib/syncUser';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  const handleAuth = async () => {
    setErrorMsg('');
    try {
      if (!email || !password) {
        setErrorMsg('Email and password are required');
        return;
      }

      const userCred = isSignUp
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password);

      await syncUserToFirestore(userCred.user);
      router.push('/dashboard');
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      if (code === 'auth/user-not-found') {
        setErrorMsg('No account found with this email');
      } else if (code === 'auth/wrong-password') {
        setErrorMsg('Invalid password');
      } else if (code === 'auth/invalid-credential') {
        setErrorMsg('Invalid credentials — please check your email and password');
      } else if (code === 'auth/email-already-in-use') {
        setErrorMsg('An account already exists with this email');
      } else {
        setErrorMsg(message);
      }
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await syncUserToFirestore(result.user);
      router.push('/dashboard');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Google sign-in failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#F5FAFF] px-4 py-12">
      <div className="w-full max-w-md space-y-4">
        <div className="rounded-2xl border border-[#CFE4F8] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0A84FF]">
            Public interactive preview
          </p>
          <p className="mt-1.5 text-sm text-[#46556E]">
            Want to explore Bridge&apos;s stage-by-stage international student
            roadmap and onboarding analytics without signing in?
          </p>
          <Link
            href="/demo"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#0A84FF] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0076E8]"
          >
            Open interactive roadmap
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-[#DCE5F1] shadow-sm space-y-4">
          <div>
            <h1 className="font-display text-xl font-semibold text-[#111113]">
              Bridge Operator {isSignUp ? 'Sign Up' : 'Sign In'}
            </h1>
            <p className="text-xs text-[#6E6E73] mt-1">
              Internal admin console for campus checklists and cohort management.
            </p>
          </div>

          {errorMsg && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs">
              {errorMsg}
            </div>
          )}

          <input
            type="email"
            className="border border-[#DCE5F1] w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#0A84FF]"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="border border-[#DCE5F1] w-full px-3.5 py-2.5 rounded-xl text-sm outline-none focus:border-[#0A84FF]"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="w-full bg-[#111113] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#27272A] transition"
            onClick={handleAuth}
          >
            {isSignUp ? 'Sign Up' : 'Sign in'} with Email
          </button>

          <div className="text-center text-xs">
            <button
              type="button"
              className="text-[#0A84FF] hover:underline"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp
                ? 'Already have an account? Sign in'
                : "Don't have an account? Sign up"}
            </button>
          </div>

          <hr className="border-[#EDF2F9]" />

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-white border border-[#DCE5F1] py-2.5 rounded-xl text-sm font-medium text-[#273752] flex items-center justify-center hover:bg-[#F8FBFF] transition"
          >
            <img src="/google-icon.svg" alt="Google" className="w-5 h-5 mr-2" />
            Sign in with Google
          </button>

          <div className="text-center pt-1">
            <Link href="/" className="text-xs text-[#8B97AA] hover:text-[#111113]">
              ← Return to Bridge homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
