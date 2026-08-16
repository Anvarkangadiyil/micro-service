"use client";

import { useState, useMemo, useEffect } from 'react';
import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { ProductGrid } from '@/features/products/components/product-grid';
import { ProductFilters, SortOption } from '@/features/products/components/product-filters';
import { Product } from '@/features/products/types/product.types';

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-desc':
          return b.title.localeCompare(a.title);
        case 'name-asc':
        default:
          return a.title.localeCompare(b.title);
      }
    });

    return result;
  }, [products, searchTerm, sortOption]);

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading title="All Products" subtitle="Discover our complete curated collection." className="mb-8" />
      
      <ProductFilters 
        onSearchChange={setSearchTerm} 
        onSortChange={setSortOption} 
      />

      {loading ? (
        <div className="py-20 text-center text-stone-500 font-light">Loading collection...</div>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </Container>
  );
}
