"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "../hooks/use-cart";
import { CartItem } from "./cart-item";
import { Button } from "@/components/ui/button";

interface CartSheetProps {
  children?: React.ReactNode;
}

export function CartSheet({ children }: CartSheetProps) {
  const { items, getTotalPrice, getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <Sheet>
      <SheetTrigger>
        {children || (
          <button className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-white border-l border-stone-200">
        <SheetHeader className="border-b border-stone-100 pb-4">
          <SheetTitle className="font-serif text-2xl text-stone-900">Your Cart</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-stone-500">
              <ShoppingBag className="h-12 w-12 text-stone-200" />
              <p className="font-serif text-lg">Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {items.map((item) => (
                <CartItem key={item.product._id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-100 pt-6 mt-auto">
            <div className="flex justify-between items-center mb-6 text-stone-900">
              <span className="font-serif text-lg">Subtotal</span>
              <span className="text-xl font-medium">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/cart">
                <Button variant="outline" className="w-full rounded-md border-stone-300 text-stone-700 h-12">
                  View Cart
                </Button>
              </Link>
              <Link href="/checkout">
                <Button className="w-full rounded-md bg-stone-900 text-stone-50 hover:bg-stone-800 h-12">
                  Checkout
                </Button>
              </Link>
            </div>
            <p className="text-xs text-center text-stone-500 mt-4">
              Shipping and taxes calculated at checkout.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
