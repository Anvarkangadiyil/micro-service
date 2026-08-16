import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { userId, items, totalAmount } = await request.json();
    const orderData = { userId, items, totalAmount, status: 'PENDING' };
    
    const res = await fetch(`${process.env.ORDER_SERVICE_URL}/api/v1/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
