"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "../types/product.types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col"
    >
      <Link href={`/products/${product._id}`} className="block overflow-hidden bg-stone-100 aspect-square relative mb-4">
        {/* Placeholder if image isn't available */}
        <div className="absolute inset-0 flex items-center justify-center bg-stone-200 text-stone-400 text-6xl font-serif">
          {product.title.charAt(0).toUpperCase()}
        </div>
        <Image
          src={`/images/products/${product.image}`}
          alt={product.title}
          fill
          className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      
      <div className="flex flex-col gap-1">
        <Link href={`/products/${product._id}`}>
          <h3 className="font-serif text-lg text-stone-900 group-hover:text-amber-700 transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-stone-600">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
