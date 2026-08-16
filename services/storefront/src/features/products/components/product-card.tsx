"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "../types/product.types";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cart-store";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const getImageUrl = (img: string) => {
    if (!img) return null;
    if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("/")) {
      return img;
    }
    return `/images/products/${img}`;
  };

  const imageUrl = getImageUrl(product.image);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex flex-col"
    >
      <div className="relative aspect-square w-full bg-stone-100 overflow-hidden mb-4 rounded-sm border border-stone-200/60">
        <Link href={`/products/${product._id}`} className="block w-full h-full relative">
          {/* Fallback Letter Graphic */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-300">
            <span className="text-5xl font-serif">{product.title?.charAt(0).toUpperCase()}</span>
            <span className="text-xs uppercase tracking-widest text-stone-400 mt-2 font-mono">{product.category || 'Item'}</span>
          </div>

          {imageUrl && !imageError && (
            <Image
              src={imageUrl}
              alt={product.title}
              fill
              className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          )}
        </Link>

        {/* Quick Add overlay button */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 bg-white/95 hover:bg-stone-900 text-stone-900 hover:text-white p-2.5 rounded-full shadow-md backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          title="Add to cart"
          aria-label="Add to cart"
        >
          <ShoppingBag className="h-4 w-4" />
        </button>

        {product.category && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-wider font-medium text-stone-700 rounded-sm">
            {product.category}
          </div>
        )}
      </div>
      
      <div className="flex flex-col gap-1">
        <Link href={`/products/${product._id}`}>
          <h3 className="font-serif text-base text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <p className="text-stone-800 font-medium">${Number(product.price).toFixed(2)}</p>
          {product.rating && (
            <span className="text-xs text-stone-500 font-mono">★ {product.rating}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
