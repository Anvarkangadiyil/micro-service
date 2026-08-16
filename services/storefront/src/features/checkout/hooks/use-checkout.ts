'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth';

interface CheckoutItem {
  productId: string;
  quantity: number;
  price: number;
}

export const useCheckout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const processCheckout = async (items: CheckoutItem[]) => {
    if (!user) {
      router.push('/login');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call to /api/checkout or /api/orders
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSuccess(true);
      
      // Redirect to orders page after short delay
      setTimeout(() => {
        router.push('/orders');
      }, 1000);
      
    } catch (err) {
      setError('Failed to process checkout');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return { processCheckout, isLoading, isSuccess, error };
};
