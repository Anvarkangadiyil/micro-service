import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || SERVICE_URLS.PRODUCT || 'http://localhost:3002';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/${id}`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: `Product ${id} not found` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/products/[id] GET route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error fetching product' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error('Error in /api/products/[id] PUT route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error updating product' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`${PRODUCT_SERVICE_URL}/api/v1/products/${id}`, {
      method: 'DELETE',
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error('Error in /api/products/[id] DELETE route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error deleting product' },
      { status: 500 }
    );
  }
}
