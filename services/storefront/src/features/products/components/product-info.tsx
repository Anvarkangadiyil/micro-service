"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Product } from "../types/product.types";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { Button } from "@/components/ui/button";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-col gap-8 py-4 md:py-0"
    >
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
          {product.title}
        </h1>
        <p className="text-2xl text-stone-600">${product.price.toFixed(2)}</p>
      </div>

      <div className="prose prose-stone text-stone-600">
        <p className="leading-relaxed whitespace-pre-line">{product.description}</p>
      </div>

      <div className="flex flex-col gap-6 pt-6 border-t border-stone-200">
        <div className="flex items-center gap-4">
          <span className="text-sm uppercase tracking-widest text-stone-500 font-medium">Quantity</span>
          <div className="flex items-center border border-stone-300 rounded-md">
            <Button variant="ghost" size="icon" onClick={decrement} className="h-10 w-10 rounded-none text-stone-500 hover:text-stone-900">
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center text-stone-900">{quantity}</span>
            <Button variant="ghost" size="icon" onClick={increment} className="h-10 w-10 rounded-none text-stone-500 hover:text-stone-900">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <AddToCartButton product={product} quantity={quantity} />
      </div>
    </motion.div>
  );
}
