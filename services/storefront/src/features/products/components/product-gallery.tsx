"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "../types/product.types";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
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

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative aspect-square w-full bg-stone-100 overflow-hidden rounded-sm border border-stone-200"
    >
      {/* Fallback Graphic */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-300">
        <span className="font-serif text-9xl select-none">
          {product.title?.charAt(0).toUpperCase()}
        </span>
        <span className="text-sm uppercase tracking-widest text-stone-400 mt-4 font-mono">
          {product.category || 'LUXE Collection'}
        </span>
      </div>
      
      {/* Actual image */}
      {imageUrl && !imageError && (
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          className={`object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      )}
    </motion.div>
  );
}
