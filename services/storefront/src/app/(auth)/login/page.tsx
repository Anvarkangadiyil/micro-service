import { Container } from '@/components/layout/container';
import { LoginForm } from '@/features/auth/components/login-form';
import Link from 'next/link';

export default function Page() {
  return (
    <Container className="py-24 flex justify-center items-center min-h-[70vh]">
      <div className="w-full max-w-md bg-stone-50 p-8">
        <h1 className="font-serif text-3xl text-center mb-8">Sign In</h1>
        <LoginForm />
        <div className="mt-6 text-center text-sm text-stone-500">
          Don't have an account? <Link href="/register" className="text-stone-900 underline hover:text-stone-700">Create one</Link>
        </div>
      </div>
    </Container>
  );
}
