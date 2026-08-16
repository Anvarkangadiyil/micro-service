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

export const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { handleRegister } = useAuth();
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    try {
      const result = await handleRegister({ name, email, password });
      if (result.success) {
        router.push('/');
      } else {
        setErrorMessage(result.message || 'Registration failed');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto border-stone-200 shadow-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-serif text-center text-stone-900">Create an Account</CardTitle>
        <CardDescription className="text-center text-stone-500">
          Enter your details below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        {errorMessage && (
          <div className="flex items-center gap-2 p-3 mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-stone-700">Full Name</Label>
            <Input 
              id="name" 
              type="text" 
              placeholder="Alice Smith" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              className="border-stone-200 focus-visible:ring-amber-500 rounded-none"
            />
          </div>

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
            <Label htmlFor="password" className="text-stone-700">Password</Label>
            <div className="relative">
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'} 
                placeholder="At least 6 characters" 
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

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-stone-700">Confirm Password</Label>
            <Input 
              id="confirmPassword" 
              type={showPassword ? 'text' : 'password'} 
              placeholder="Confirm your password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required 
              className="border-stone-200 focus-visible:ring-amber-500 rounded-none"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-none py-2.5 uppercase tracking-widest text-xs font-medium" 
            disabled={isLoading}
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center text-sm text-stone-500 border-t border-stone-100 pt-4">
        Already have an account?{' '}
        <Link href="/login" className="ml-1 text-amber-700 hover:text-amber-800 font-medium underline underline-offset-4">
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
};
