"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Product } from "../types/product.types";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative aspect-square w-full bg-stone-100 overflow-hidden"
    >
      {/* Placeholder */}
      <div className="absolute inset-0 flex items-center justify-center bg-stone-200">
        <span className="text-stone-400 font-serif text-9xl select-none">
          {product.title.charAt(0).toUpperCase()}
        </span>
      </div>
      
      {/* Actual image */}
      <Image
        src={`/images/products/${product.image}`}
        alt={product.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
        priority
      />
    </motion.div>
  );
}
