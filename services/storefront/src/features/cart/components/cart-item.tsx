"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { CartItem as CartItemType } from "../types/cart.types";
import { useCart } from "../hooks/use-cart";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getImageUrl = (img: string) => {
    if (!img) return null;
    if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("/")) {
      return img;
    }
    return `/images/products/${img}`;
  };

  const imageUrl = getImageUrl(product.image);

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(product._id, quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(product._id, quantity + 1);
  };

  return (
    <div className="flex gap-4 py-4 border-b border-stone-100 last:border-0 items-center">
      <Link href={`/products/${product._id}`} className="shrink-0 relative h-20 w-20 bg-stone-100 block overflow-hidden rounded-sm border border-stone-200">
        <div className="absolute inset-0 flex items-center justify-center bg-stone-100 text-stone-300 font-serif text-xl">
          {product.title?.charAt(0).toUpperCase()}
        </div>
        {imageUrl && !imageError && (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className={`object-cover z-10 transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            sizes="80px"
          />
        )}
      </Link>

      <div className="flex flex-col flex-1 justify-between py-1">
        <div className="flex justify-between items-start gap-2">
          <Link href={`/products/${product._id}`}>
            <h4 className="font-serif text-sm text-stone-900 line-clamp-1 hover:text-amber-700 transition-colors font-medium">
              {product.title}
            </h4>
          </Link>
          <button 
            onClick={() => removeItem(product._id)}
            className="text-stone-400 hover:text-stone-900 transition-colors p-1"
            title="Remove item"
            aria-label="Remove item"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-between items-end mt-2">
          <div className="flex items-center border border-stone-200 rounded-sm bg-white">
            <button 
              onClick={handleDecrement}
              className="h-7 w-7 flex items-center justify-center text-stone-500 hover:text-stone-900 disabled:opacity-30"
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-7 text-center text-xs font-medium text-stone-900">{quantity}</span>
            <button 
              onClick={handleIncrement}
              className="h-7 w-7 flex items-center justify-center text-stone-500 hover:text-stone-900"
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <p className="font-medium text-sm text-stone-900">
            ${(product.price * quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
