"use client";

import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { OrderList } from '@/features/orders/components/order-list';
import { useAuthStore } from '@/features/auth/store/auth-store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Page() {
  const { isAuthenticated, user, isHydrated, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isHydrated, router]);

  if (!isHydrated || !isAuthenticated || !user) return null;

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading title="My Account" className="mb-12" />
      
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-4">
          <Link href="/profile" className="text-stone-500 hover:text-stone-900 border-l-2 border-transparent pl-4 py-1">Profile</Link>
          <Link href="/orders" className="font-medium text-stone-900 border-l-2 border-stone-900 pl-4 py-1">Order History</Link>
          <button onClick={logout} className="text-stone-500 hover:text-stone-900 text-left border-l-2 border-transparent pl-4 py-1 mt-4">
            Sign out
          </button>
        </aside>
        
        <main className="flex-1">
          <h2 className="text-xl font-serif mb-6">Order History</h2>
          <OrderList userId={user.id} />
        </main>
      </div>
    </Container>
  );
}
