'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { isAdminUser } from '@/lib/admin';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (isAdminUser(user)) router.replace('/admin/dashboard');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const message =
        error.code === 'invalid_credentials' ? 'Invalid email or password.'
        : error.code === 'email_not_confirmed' ? 'Please confirm your email before signing in.'
        : error.status === 429 ? 'Too many sign-in attempts. Please wait and try again.'
        : 'Unable to sign in right now. Please try again.';
      setError(message);
      toast.error(message);
    } else {
      toast.success('Welcome back!');
      router.push('/admin/dashboard');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-birds-cream p-4">
      <Link
        href="/"
        className="absolute top-6 left-6 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-birds-green transition"
      >
        <ArrowLeft size={16} /> Back to homepage
      </Link>
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4">
        <h1 className="font-display text-2xl font-bold text-birds-green-dark text-center">Login</h1>
        <label className="sr-only" htmlFor="admin-email">Email</label>
        <Input
          id="admin-email"
          type="email"
          placeholder="Email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label className="sr-only" htmlFor="admin-password">Password</label>
        <div className="relative">
          <Input
            id="admin-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pr-11"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-birds-green transition"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && <p role="alert" className="text-red-500 text-sm">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? 'Logging in...' : 'Log in'}</Button>
      </form>
    </div>
  );
}
