import { Product } from '../types/product.types';

export const getAllProducts = async (params?: { search?: string; category?: string }): Promise<Product[]> => {
  try {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.category && params.category !== 'all') query.set('category', params.category);

    const queryString = query.toString();
    const endpoint = `/api/products${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(endpoint, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }

    const json = await res.json();
    if (Array.isArray(json)) return json;
    if (json && Array.isArray(json.data)) return json.data;
    return [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getProductById = async (id: number | string): Promise<Product | null> => {
  try {
    const res = await fetch(`/api/products/${id}`, { cache: 'no-store' });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`Failed to fetch product ${id}: ${res.status}`);
    }

    const json = await res.json();
    if (json && json.data !== undefined) return json.data;
    return json;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};
