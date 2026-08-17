import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const GATEWAY_URL = process.env.API_GATEWAY_URL || SERVICE_URLS.GATEWAY || 'http://localhost:3004';

function getForwardHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authHeader = request.headers.get('authorization');
  const cookie = request.headers.get('cookie');
  if (authHeader) headers['authorization'] = authHeader;
  if (cookie) headers['cookie'] = cookie;
  return headers;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const headers = getForwardHeaders(request);
    const res = await fetch(`${GATEWAY_URL}/api/v1/products/${id}`, {
      cache: 'no-store',
      headers,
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
    const headers = getForwardHeaders(request);

    const res = await fetch(`${GATEWAY_URL}/api/v1/products/${id}`, {
      method: 'PUT',
      headers,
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
    const headers = getForwardHeaders(request);

    const res = await fetch(`${GATEWAY_URL}/api/v1/products/${id}`, {
      method: 'DELETE',
      headers,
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
