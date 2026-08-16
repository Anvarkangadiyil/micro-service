import { Container } from '@/components/layout/container';
import { ProductGallery } from '@/features/products/components/product-gallery';
import { ProductInfo } from '@/features/products/components/product-info';
import { ProductGrid } from '@/features/products/components/product-grid';
import { SectionHeading } from '@/components/shared/section-heading';
import { Product } from '@/features/products/types/product.types';
import { SERVICE_URLS } from '@/lib/constants';
import Link from 'next/link';

async function getProduct(id: string): Promise<Product | null> {
  const productServiceUrl = process.env.PRODUCT_SERVICE_URL || SERVICE_URLS.PRODUCT || 'http://localhost:3002';
  try {
    const res = await fetch(`${productServiceUrl}/api/v1/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.data !== undefined) return json.data;
    if (json && json._id) return json;
    return null;
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    return null;
  }
}

async function getRelatedProducts(currentId: number): Promise<Product[]> {
  const productServiceUrl = process.env.PRODUCT_SERVICE_URL || SERVICE_URLS.PRODUCT || 'http://localhost:3002';
  try {
    const res = await fetch(`${productServiceUrl}/api/v1/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    const data = Array.isArray(json) ? json : (json?.data || []);
    return Array.isArray(data) ? data.filter((p: Product) => p._id !== currentId).slice(0, 4) : [];
  } catch (error) {
    console.error('Failed to fetch related products:', error);
    return [];
  }
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-serif mb-4 text-stone-900">Product not found</h1>
        <p className="text-stone-500 mb-8 font-light">The product you are looking for does not exist or has been removed.</p>
        <Link href="/products" className="inline-block bg-stone-900 text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-stone-800 transition-colors">
          Browse All Products
        </Link>
      </Container>
    );
  }

  const relatedProducts = await getRelatedProducts(product._id);

  return (
    <div className="py-12 md:py-24">
      <Container>
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 mb-8">
          <Link href="/products" className="hover:text-stone-900 transition-colors">Products</Link>
          <span>/</span>
          {product.category && (
            <>
              <span>{product.category}</span>
              <span>/</span>
            </>
          )}
          <span className="text-stone-900 font-medium truncate">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24 items-start">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>

        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-stone-200">
            <SectionHeading 
              title="You May Also Like" 
              subtitle="Complementary pieces designed with the same attention to detail." 
              align="center" 
              className="mb-12" 
            />
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </Container>
    </div>
  );
}
