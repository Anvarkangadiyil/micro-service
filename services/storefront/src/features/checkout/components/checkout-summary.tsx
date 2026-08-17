'use client';

import { Button } from '@/components/ui/button';
import { useCheckout } from '../hooks/use-checkout';
import { useCartStore } from '@/features/cart/store/cart-store';
import { formatPrice } from '@/lib/utils';
import { PaymentMethod } from './payment-method';
import { StripeProvider } from '@/providers/stripe-provider';
import Link from 'next/link';

export const CheckoutSummary = () => {
  const { initiateCheckout, onPaymentSuccess, onPaymentError, isLoading, isSuccess, error, checkoutData } = useCheckout();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const handlePaymentSuccess = () => {
    clearCart();
    onPaymentSuccess();
  };

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200 text-center">
        <h3 className="text-lg font-serif text-stone-900 mb-2">Your cart is empty</h3>
        <p className="text-sm text-stone-500 mb-4">Add products to your cart before proceeding to checkout.</p>
        <Link href="/products">
          <Button variant="outline" className="text-xs uppercase tracking-wider">
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
      <h3 className="text-lg font-serif text-stone-900 mb-4">Order Summary</h3>

      {!isSuccess && (
        <>
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.product._id} className="flex justify-between text-sm">
                <span className="text-stone-600">{item.product.title} x {item.quantity}</span>
                <span className="text-stone-900 font-medium">{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 py-4 border-t border-stone-200 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-600">Subtotal</span>
              <span className="text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Shipping</span>
              <span className="text-stone-900">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-4 border-t border-stone-200 mb-6">
            <span className="font-serif text-lg text-stone-900">Total</span>
            <span className="font-serif text-lg text-stone-900">{formatPrice(total)}</span>
          </div>
        </>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {!checkoutData ? (
        <Button
          className="w-full bg-stone-900 hover:bg-stone-800 text-white h-12 text-base rounded-none"
          onClick={() => initiateCheckout(
            items.map(i => ({ productId: String(i.product._id), quantity: i.quantity, price: i.product.price })),
            total
          )}
          disabled={isLoading || items.length === 0}
        >
          {isLoading ? 'Creating Order...' : 'Proceed to Payment'}
        </Button>
      ) : (
        <StripeProvider clientSecret={checkoutData.clientSecret}>
          <PaymentMethod
            clientSecret={checkoutData.clientSecret}
            onSuccess={handlePaymentSuccess}
            onError={onPaymentError}
            isSuccess={isSuccess}
          />
        </StripeProvider>
      )}
    </div>
  );
};
