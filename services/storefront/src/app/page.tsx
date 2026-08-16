import { HeroSection } from '@/components/shared/hero-section';
import { Container } from '@/components/layout/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { ProductGrid } from '@/features/products/components/product-grid';
import { Button } from '@/components/ui/button';
import { SERVICE_URLS } from '@/lib/constants';
import { Product } from '@/features/products/types/product.types';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function getFeaturedProducts(): Promise<Product[]> {
  const productServiceUrl = process.env.PRODUCT_SERVICE_URL || SERVICE_URLS.PRODUCT || 'http://localhost:3002';
  try {
    const res = await fetch(`${productServiceUrl}/api/v1/products`, {
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      console.warn(`Product service responded with status ${res.status}`);
      return [];
    }

    const json = await res.json();
    let productList: Product[] = [];

    if (Array.isArray(json)) {
      productList = json;
    } else if (json && Array.isArray(json.data)) {
      productList = json.data;
    }

    return productList.slice(0, 4);
  } catch (error) {
    console.error('Failed to fetch featured products:', error);
    return [];
  }
}

export default async function Page() {
  const products = await getFeaturedProducts();

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection 
        title="Curated for the Modern Life"
        subtitle="Discover our collection of thoughtfully designed essentials for your everyday life."
        ctaText="Shop Now"
        ctaHref="/products"
      />

      <section className="py-24 bg-white">
        <Container>
          <div className="flex justify-between items-end mb-16">
            <SectionHeading 
              title="Featured Collection" 
              subtitle="Our most sought-after essentials, handcrafted with intention."
            />
            <Link href="/products" className="hidden sm:inline-block text-stone-600 hover:text-stone-900 text-sm font-medium underline underline-offset-4">
              View All Products &rarr;
            </Link>
          </div>
          <ProductGrid products={products} />
        </Container>
      </section>

      <section className="py-24 bg-stone-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h3 className="font-serif text-xl text-stone-900 mb-4">Free Shipping</h3>
              <p className="text-stone-600 font-light">On all orders over $150. Beautifully packaged and carbon neutral.</p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-stone-900 mb-4">Easy Returns</h3>
              <p className="text-stone-600 font-light">30-day return policy for peace of mind. No questions asked.</p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-stone-900 mb-4">Premium Quality</h3>
              <p className="text-stone-600 font-light">Ethically sourced materials and exceptional craftsmanship.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 bg-stone-900 text-stone-50">
        <Container>
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-serif text-3xl mb-4">Stay in the loop</h2>
            <p className="text-stone-400 mb-8 font-light">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex flex-col sm:flex-row gap-4" action="#">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 px-4 py-3 bg-stone-800 border-none text-stone-100 placeholder:text-stone-500 focus:ring-1 focus:ring-amber-700 outline-none"
                required
              />
              <Button type="submit" className="bg-amber-700 hover:bg-amber-600 text-white rounded-none px-8 py-3 uppercase tracking-widest text-xs h-auto">
                Subscribe
              </Button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
