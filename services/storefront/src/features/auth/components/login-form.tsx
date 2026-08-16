'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../hooks/use-auth';
import Link from 'next/link';

const SEEDED_USERS = [
  { _id: '1', name: 'Alice Smith', email: 'alice@example.com', wishlist: [] },
  { _id: '2', name: 'Bob Jones', email: 'bob@example.com', wishlist: [] },
];

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = SEEDED_USERS.find(u => u.email === email) || { _id: Date.now().toString(), name: email.split('@')[0], email, wishlist: [] };
      login(user);
      router.push('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (user: typeof SEEDED_USERS[0]) => {
    login(user);
    router.push('/');
  };

  return (
    <Card className="w-full max-w-md mx-auto border-stone-200">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-serif text-center text-stone-900">Welcome Back</CardTitle>
        <CardDescription className="text-center text-stone-500">
          Enter your email to sign in
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-stone-700">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="m@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              className="border-stone-200 focus-visible:ring-amber-500"
            />
          </div>
          <Button type="submit" className="w-full bg-stone-900 hover:bg-stone-800 text-white" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-stone-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-stone-500">Or quick login</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {SEEDED_USERS.map((user) => (
            <Button 
              key={user._id} 
              variant="outline" 
              className="border-stone-200 hover:bg-stone-50 hover:text-stone-900"
              onClick={() => handleQuickLogin(user)}
            >
              {user.name}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-center text-sm text-stone-500">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="ml-1 text-amber-600 hover:text-amber-700 font-medium">
          Sign up
        </Link>
      </CardFooter>
    </Card>
  );
};
