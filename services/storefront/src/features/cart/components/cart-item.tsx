"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { CartItem as CartItemType } from "../types/cart.types";
import { useCart } from "../hooks/use-cart";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(product._id, quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(product._id, quantity + 1);
  };

  return (
    <div className="flex gap-4 py-4 border-b border-stone-100 last:border-0">
      <Link href={`/products/${product._id}`} className="shrink-0 relative h-24 w-24 bg-stone-100 block overflow-hidden rounded-md">
        <div className="absolute inset-0 flex items-center justify-center bg-stone-200 text-stone-400 font-serif text-2xl">
          {product.title.charAt(0).toUpperCase()}
        </div>
        <Image
          src={`/images/products/${product.image}`}
          alt={product.title}
          fill
          className="object-cover z-10 opacity-0 transition-opacity duration-300"
          onLoadingComplete={(img) => img.classList.remove('opacity-0')}
          sizes="96px"
        />
      </Link>

      <div className="flex flex-col flex-1 justify-between py-1">
        <div className="flex justify-between items-start gap-2">
          <Link href={`/products/${product._id}`}>
            <h4 className="font-serif text-stone-900 line-clamp-2 hover:text-amber-700 transition-colors">
              {product.title}
            </h4>
          </Link>
          <button 
            onClick={() => removeItem(product._id)}
            className="text-stone-400 hover:text-stone-900 transition-colors p-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-between items-end">
          <div className="flex items-center border border-stone-200 rounded-md bg-white">
            <button 
              onClick={handleDecrement}
              className="h-8 w-8 flex items-center justify-center text-stone-500 hover:text-stone-900 disabled:opacity-50"
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center text-sm font-medium">{quantity}</span>
            <button 
              onClick={handleIncrement}
              className="h-8 w-8 flex items-center justify-center text-stone-500 hover:text-stone-900"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <p className="font-medium text-stone-900">
            ${(product.price * quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
