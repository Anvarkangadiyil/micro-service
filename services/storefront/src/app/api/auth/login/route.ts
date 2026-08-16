import { NextResponse } from 'next/server';
import { SERVICE_URLS } from '@/lib/constants';

const TARGET_URL = process.env.API_GATEWAY_URL || SERVICE_URLS.GATEWAY || process.env.USER_SERVICE_URL || 'http://localhost:3004';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const target = `${TARGET_URL}/api/v1/auth/login`;

    const res = await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': request.headers.get('user-agent') || 'Browser Client',
        'X-Forwarded-For': request.headers.get('x-forwarded-for') || '',
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    const response = NextResponse.json(data, { status: res.status });

    // Forward Set-Cookie header if provided by auth service
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) {
      response.headers.set('Set-Cookie', setCookie);
    }

    return response;
  } catch (error: any) {
    console.error('Error in /api/auth/login proxy:', error);
    return NextResponse.json(
      { success: false, status: 500, message: 'Internal Server Error connecting to auth gateway' },
      { status: 500 }
    );
  }
}
