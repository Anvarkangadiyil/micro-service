"use client";

import { useState, useEffect, useCallback } from "react";
import { Product } from "../types/product.types";
import { getAllProducts } from "../api/product-api";

interface UseProductsOptions {
  category?: string;
  search?: string;
}

export function useProducts(options?: UseProductsOptions) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getAllProducts({
        category: options?.category,
        search: options?.search,
      });
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error fetching products'));
    } finally {
      setIsLoading(false);
    }
  }, [options?.category, options?.search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, isLoading, error, refetch: fetchProducts };
}
