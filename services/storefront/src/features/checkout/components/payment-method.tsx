'use client';

import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '@/components/ui/button';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';

interface PaymentMethodProps {
  clientSecret: string;
  onSuccess: () => void;
  onError: (message: string) => void;
  isSuccess: boolean;
}

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#1c1917',
      fontFamily: 'inherit',
      '::placeholder': {
        color: '#a8a29e',
      },
    },
    invalid: {
      color: '#dc2626',
    },
  },
};

export const PaymentMethod = ({ clientSecret, onSuccess, onError, isSuccess }: PaymentMethodProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!stripe || !elements) return;

    setIsProcessing(true);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (error) {
        onError(error.message || 'Payment failed');
      } else if (paymentIntent?.status === 'succeeded') {
        onSuccess();
      }
    } catch (err: any) {
      onError(err.message || 'An unexpected error occurred');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
        <p className="text-green-800 font-medium">Payment successful!</p>
        <p className="text-green-600 text-sm mt-1">Redirecting to your orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-serif text-stone-900 border-b border-stone-200 pb-2">Payment Method</h3>

      <div className="bg-white border border-stone-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-4">
          <CreditCard className="w-4 h-4 text-stone-500" />
          <span className="text-sm font-medium text-stone-700">Card Details</span>
        </div>

        <div className="border border-stone-200 rounded-md p-3 bg-stone-50">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>

        <div className="flex items-center space-x-1 mt-3">
          <Lock className="w-3 h-3 text-stone-400" />
          <span className="text-xs text-stone-400">Secured by Stripe. Card details never touch our servers.</span>
        </div>
      </div>

      <Button
        className="w-full bg-stone-900 hover:bg-stone-800 text-white h-12 text-base rounded-none"
        onClick={handlePayment}
        disabled={!stripe || isProcessing || isSuccess}
      >
        {isProcessing ? 'Processing Payment...' : 'Pay Now'}
      </Button>
    </div>
  );
};
