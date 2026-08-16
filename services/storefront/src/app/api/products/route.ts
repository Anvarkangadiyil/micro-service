import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || SERVICE_URLS.PRODUCT || 'http://localhost:3002';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();
    const targetUrl = `${PRODUCT_SERVICE_URL}/api/v1/products${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(targetUrl, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: 'Failed to fetch products from service' },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/products GET route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error connecting to product service' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error('Error in /api/products POST route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error creating product' },
      { status: 500 }
    );
  }
}
