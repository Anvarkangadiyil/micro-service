import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(`${process.env.PRODUCT_SERVICE_URL}/api/v1/products`);
    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch products' }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
