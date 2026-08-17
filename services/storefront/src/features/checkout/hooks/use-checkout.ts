'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth';

interface CheckoutItem {
  productId: string;
  quantity: number;
  price: number;
}

interface CheckoutResult {
  orderId: number;
  clientSecret: string;
  paymentIntentId: string;
}

export const useCheckout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkoutData, setCheckoutData] = useState<CheckoutResult | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const initiateCheckout = async (items: CheckoutItem[], totalAmount: number) => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id || user.id,
          items,
          totalAmount,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Checkout failed');
      }

      setCheckoutData(data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to process checkout');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const onPaymentSuccess = () => {
    setIsSuccess(true);
    setTimeout(() => {
      router.push('/orders');
    }, 2000);
  };

  const onPaymentError = (message: string) => {
    setError(message);
  };

  return { initiateCheckout, onPaymentSuccess, onPaymentError, isLoading, isSuccess, error, checkoutData };
};
