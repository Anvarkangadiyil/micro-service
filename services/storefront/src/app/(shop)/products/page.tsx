"use client";

import { useState, useMemo, useEffect } from 'react';
import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { ProductGrid } from '@/features/products/components/product-grid';
import { ProductFilters, SortOption } from '@/features/products/components/product-filters';
import { Product } from '@/features/products/types/product.types';
import { getAllProducts } from '@/features/products/api/product-api';

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    products.forEach((p) => {
      if (p.category) {
        cats.add(p.category);
      }
    });
    return Array.from(cats);
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return (a.price || 0) - (b.price || 0);
        case 'price-desc':
          return (b.price || 0) - (a.price || 0);
        case 'name-desc':
          return (b.title || '').localeCompare(a.title || '');
        case 'name-asc':
        default:
          return (a.title || '').localeCompare(b.title || '');
      }
    });

    return result;
  }, [products, selectedCategory, searchTerm, sortOption]);

  return (
    <Container className="py-12 md:py-24">
      <SectionHeading 
        title="All Products" 
        subtitle="Discover our complete curated collection of everyday essentials." 
        className="mb-4" 
      />
      
      <ProductFilters 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onSearchChange={setSearchTerm} 
        onSortChange={setSortOption} 
      />

      <div className="flex justify-between items-center mb-6 text-sm text-stone-500 font-light">
        <span>
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </span>
      </div>

      {loading ? (
        <div className="py-24 text-center text-stone-500 font-light flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-900 rounded-full animate-spin"></div>
          <span>Loading collection...</span>
        </div>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </Container>
  );
}
