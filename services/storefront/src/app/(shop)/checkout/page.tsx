"use client";

import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { CheckoutForm } from '@/features/checkout/components/checkout-form';
import { CheckoutSummary } from '@/features/checkout/components/checkout-summary';
import { useAuthStore } from '@/features/auth/store/auth-store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Page() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout');
    }
  }, [isAuthenticated, router]);

  if (!mounted || !isAuthenticated) return null;

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading title="Checkout" className="mb-12" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <CheckoutForm />
        </div>
        <div>
          <CheckoutSummary />
        </div>
      </div>
    </Container>
  );
}
