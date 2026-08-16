import { Container } from '@/components/layout/container';
import { RegisterForm } from '@/features/auth/components/register-form';
import Link from 'next/link';

export default function Page() {
  return (
    <Container className="py-24 flex justify-center items-center min-h-[70vh]">
      <div className="w-full max-w-md bg-stone-50 p-8">
        <h1 className="font-serif text-3xl text-center mb-8">Create Account</h1>
        <RegisterForm />
        <div className="mt-6 text-center text-sm text-stone-500">
          Already have an account? <Link href="/login" className="text-stone-900 underline hover:text-stone-700">Sign in</Link>
        </div>
      </div>
    </Container>
  );
}
