import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const TARGET_URL = process.env.API_GATEWAY_URL || SERVICE_URLS.GATEWAY || process.env.USER_SERVICE_URL || 'http://localhost:3004';

export async function POST(request: Request) {
  try {
    const target = `${TARGET_URL}/api/v1/auth/logout`;
    const authHeader = request.headers.get('authorization');
    const cookie = request.headers.get('cookie');

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (authHeader) headers['authorization'] = authHeader;
    if (cookie) headers['cookie'] = cookie;

    const res = await fetch(target, {
      method: 'POST',
      headers,
    });

    const data = await res.json();
    const response = NextResponse.json(data, { status: res.status });

    response.cookies.delete('token');
    return response;
  } catch (error: any) {
    console.error('Error in /api/auth/logout proxy:', error);
    return NextResponse.json(
      { success: false, status: 500, message: 'Internal Server Error during logout' },
      { status: 500 }
    );
  }
}
