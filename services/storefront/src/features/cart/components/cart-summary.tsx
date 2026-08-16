"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCartStore } from "../store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartSummary() {
  const items = useCartStore((state) => state.items);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-stone-50 rounded-lg p-6 lg:p-8 border border-stone-200">
      <h2 className="font-serif text-2xl text-stone-900 mb-6">Order Summary</h2>
      
      <div className="space-y-4 mb-6 text-stone-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-medium text-stone-900">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
      </div>
      
      <div className="border-t border-stone-200 pt-6 mb-8 flex justify-between items-center text-stone-900">
        <span className="font-serif text-xl">Total</span>
        <span className="text-2xl font-medium">{formatPrice(total)}</span>
      </div>
      
      <Link href="/checkout">
        <Button className="w-full bg-stone-900 text-stone-50 hover:bg-stone-800 h-14 text-base rounded-none">
          Proceed to Checkout
        </Button>
      </Link>
    </div>
  );
}
