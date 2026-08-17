import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const GATEWAY_URL = process.env.API_GATEWAY_URL || SERVICE_URLS.GATEWAY || 'http://localhost:3004';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const queryString = searchParams.toString();
    const targetUrl = `${GATEWAY_URL}/api/v1/products${queryString ? `?${queryString}` : ''}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const authHeader = request.headers.get('authorization');
    const cookie = request.headers.get('cookie');
    if (authHeader) headers['authorization'] = authHeader;
    if (cookie) headers['cookie'] = cookie;

    const res = await fetch(targetUrl, {
      cache: 'no-store',
      headers,
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: 'Failed to fetch products from gateway' },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/products GET route:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error connecting to API gateway' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const authHeader = request.headers.get('authorization');
    const cookie = request.headers.get('cookie');
    if (authHeader) headers['authorization'] = authHeader;
    if (cookie) headers['cookie'] = cookie;

    const res = await fetch(`${GATEWAY_URL}/api/v1/products`, {
      method: 'POST',
      headers,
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
