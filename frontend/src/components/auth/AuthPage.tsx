import { useState } from 'react';
import { ArrowRight, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import AuthPicture from './AuthPicture';
import Field from './Field';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && password !== confirm) {
      toast.error('Passwords do not match');
      return;
    }
    if (mode === 'signup' && password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        toast.success('Welcome back!');
      } else {
        await signup(name, email, password);
        toast.success('Account created! Welcome to Moonlog');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const isSignup = mode === 'signup';

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] lg:grid-cols-[1.15fr_1fr] lg:grid-rows-1 lg:p-5">
      <AuthPicture />

      <main className="flex items-start justify-center px-6 py-10 sm:px-12 lg:items-center">
        <div className="w-full max-w-[400px]">
          <h1 className="text-3xl font-bold sm:text-[34px]">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-muted">
            {isSignup ? 'It only takes a minute.' : 'Sign in to see how your cycle is going.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {isSignup && (
              <Field label="Full name" icon={UserRound} value={name} onValue={setName} autoComplete="name" />
            )}
            <Field label="Email" icon={Mail} type="email" value={email} onValue={setEmail} autoComplete="email" />
            <Field
              label="Password"
              icon={LockKeyhole}
              type="password"
              value={password}
              onValue={setPassword}
              hint={isSignup ? 'At least 8 characters' : undefined}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
            />
            {isSignup && (
              <Field
                label="Confirm password"
                icon={LockKeyhole}
                type="password"
                value={confirm}
                onValue={setConfirm}
                autoComplete="new-password"
              />
            )}
            <button type="submit" disabled={loading} className="btn-primary h-[54px] w-full">
              {isSignup
                ? loading ? 'Creating account...' : 'Create account'
                : loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight size={19} aria-hidden="true" />}
            </button>
          </form>

          <p className="mt-6 text-center text-muted">
            {isSignup ? 'Already have an account?' : 'New to Moonlog?'}{' '}
            <button
              type="button"
              onClick={() => setMode(isSignup ? 'login' : 'signup')}
              className="font-semibold text-rose hover:text-rose-dark hover:underline"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
