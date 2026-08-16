"use client";

import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { useCartStore } from '@/features/cart/store/cart-store';
import { CartItem } from '@/features/cart/components/cart-item';
import { CartSummary } from '@/features/cart/components/cart-summary';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Page() {
  const items = useCartStore((state) => state.items);

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading title="Your Cart" className="mb-12" />
      
      {items.length === 0 ? (
        <div className="text-center py-24 bg-stone-50">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">Your cart is empty</h2>
          <p className="text-stone-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link href="/products">
            <Button className="rounded-none bg-stone-900 hover:bg-stone-800 text-white uppercase tracking-widest text-xs px-8 h-12">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <CartItem key={item.product._id} item={item} />
            ))}
          </div>
          <div>
            <CartSummary />
          </div>
        </div>
      )}
    </Container>
  );
}
