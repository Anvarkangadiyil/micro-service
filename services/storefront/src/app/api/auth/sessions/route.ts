import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const TARGET_URL = process.env.API_GATEWAY_URL || SERVICE_URLS.GATEWAY || process.env.USER_SERVICE_URL || 'http://localhost:3004';

export async function GET(request: Request) {
  try {
    const target = `${TARGET_URL}/api/v1/auth/sessions`;
    const authHeader = request.headers.get('authorization');
    const cookie = request.headers.get('cookie');

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (authHeader) headers['authorization'] = authHeader;
    if (cookie) headers['cookie'] = cookie;

    const res = await fetch(target, {
      cache: 'no-store',
      headers,
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error: any) {
    console.error('Error in /api/auth/sessions proxy:', error);
    return NextResponse.json(
      { success: false, status: 500, message: 'Internal Server Error fetching sessions' },
      { status: 500 }
    );
  }
}
