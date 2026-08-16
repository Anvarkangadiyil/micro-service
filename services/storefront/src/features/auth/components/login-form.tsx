'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../hooks/use-auth';
import Link from 'next/link';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { name: 'Alice Smith', email: 'alice@example.com', password: 'password123' },
  { name: 'Bob Jones', email: 'bob@example.com', password: 'password123' },
];

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { handleLogin } = useAuth();
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const result = await handleLogin({ email, password });
      if (result.success) {
        router.push('/');
      } else {
        setErrorMessage(result.message || 'Invalid email or password');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (account: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(account.email);
    setPassword(account.password);
    setErrorMessage('');
    setIsLoading(true);

    try {
      const result = await handleLogin({ email: account.email, password: account.password });
      if (result.success) {
        router.push('/');
      } else {
        setErrorMessage(result.message || 'Quick login failed');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto border-stone-200 shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-serif text-center text-stone-900">Welcome Back</CardTitle>
        <CardDescription className="text-center text-stone-500">
          Enter your email and password to sign in
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {errorMessage && (
          <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-stone-700">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="alice@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              className="border-stone-200 focus-visible:ring-amber-500 rounded-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="text-stone-700">Password</Label>
            </div>
            <div className="relative">
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                className="border-stone-200 focus-visible:ring-amber-500 pr-10 rounded-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-none py-2.5 uppercase tracking-widest text-xs font-medium" 
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-stone-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-stone-500 font-mono tracking-widest">Demo Accounts</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {DEMO_ACCOUNTS.map((account) => (
            <Button 
              key={account.email} 
              variant="outline" 
              type="button"
              disabled={isLoading}
              className="border-stone-200 hover:bg-stone-100 hover:text-stone-900 text-xs rounded-none flex flex-col h-auto py-2 items-start"
              onClick={() => handleQuickLogin(account)}
            >
              <span className="font-medium text-stone-900">{account.name}</span>
              <span className="text-[10px] text-stone-500 font-mono">{account.email}</span>
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-center text-sm text-stone-500 border-t border-stone-100 pt-4">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="ml-1 text-amber-700 hover:text-amber-800 font-medium underline underline-offset-4">
          Sign up
        </Link>
      </CardFooter>
    </Card>
  );
};
