import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(`${process.env.ORDER_SERVICE_URL}/api/v1/orders`);
    if (!res.ok) return NextResponse.json({ error: 'Failed to fetch' }, { status: res.status });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${process.env.ORDER_SERVICE_URL}/api/v1/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
