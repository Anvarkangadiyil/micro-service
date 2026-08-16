"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Product } from "@/features/products/types/product.types";
import { useCart } from "../hooks/use-cart";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
}

export function AddToCartButton({ product, quantity = 1 }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <Button
      onClick={handleAddToCart}
      className="w-full relative overflow-hidden bg-stone-900 text-stone-50 hover:bg-stone-800 transition-colors h-12 rounded-md"
      disabled={isAdded}
    >
      <AnimatePresence mode="wait">
        {isAdded ? (
          <motion.div
            key="added"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="flex items-center gap-2 absolute"
          >
            <Check className="h-5 w-5" />
            <span>Added!</span>
          </motion.div>
        ) : (
          <motion.div
            key="add"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="flex items-center gap-2 absolute"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Add to Cart</span>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Invisible placeholder to maintain width */}
      <div className="flex items-center gap-2 opacity-0 pointer-events-none">
        <ShoppingBag className="h-5 w-5" />
        <span>Add to Cart</span>
      </div>
    </Button>
  );
}
