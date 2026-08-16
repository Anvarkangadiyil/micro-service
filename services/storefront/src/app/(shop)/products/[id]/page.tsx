import { Container } from '@/components/layout/container';
import { ProductGallery } from '@/features/products/components/product-gallery';
import { ProductInfo } from '@/features/products/components/product-info';
import { ProductGrid } from '@/features/products/components/product-grid';
import { SectionHeading } from '@/components/shared/section-heading';
import { Product } from '@/features/products/types/product.types';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${process.env.PRODUCT_SERVICE_URL || 'http://localhost:3002'}/api/v1/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`Failed to fetch product ${id}`, error);
    return null;
  }
}

async function getRelatedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.PRODUCT_SERVICE_URL || 'http://localhost:3002'}/api/v1/products`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data.slice(0, 4);
  } catch (error) {
    console.error('Failed to fetch related products', error);
    return [];
  }
}

export default async function Page({ params }: PageProps<'/products/[id]'>) {
  const { id } = await params;
  const product = await getProduct(id);
  const relatedProducts = await getRelatedProducts();

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-2xl font-serif">Product not found</h1>
      </Container>
    );
  }

  return (
    <div className="py-12 md:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>

        <SectionHeading title="You May Also Like" align="center" className="mb-12" />
        <ProductGrid products={relatedProducts.filter((p) => p._id !== product._id)} />
      </Container>
    </div>
  );
}
