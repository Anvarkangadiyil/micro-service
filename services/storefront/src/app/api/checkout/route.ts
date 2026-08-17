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

export async function POST(request: Request) {
  try {
    const { userId, items, totalAmount } = await request.json();
    const headers = getForwardHeaders(request);

    // Step 1: Create order with pending status
    const orderRes = await fetch(`${GATEWAY_URL}/api/v1/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ userId, items, totalAmount, status: 'pending' }),
    });

    const orderData = await orderRes.json();
    if (!orderRes.ok || !orderData.success) {
      return NextResponse.json(
        { success: false, message: orderData.message || 'Failed to create order' },
        { status: orderRes.status }
      );
    }

    const orderId = orderData.data._id;

    // Step 2: Create payment intent
    const paymentRes = await fetch(`${GATEWAY_URL}/api/v1/payments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ orderId, amount: totalAmount, userId }),
    });

    const paymentData = await paymentRes.json();
    if (!paymentRes.ok || !paymentData.success) {
      return NextResponse.json(
        { success: false, message: paymentData.message || 'Failed to create payment intent' },
        { status: paymentRes.status }
      );
    }

    // Step 3: Return clientSecret to frontend
    return NextResponse.json({
      success: true,
      data: {
        orderId,
        clientSecret: paymentData.data.clientSecret,
        paymentIntentId: paymentData.data.paymentIntentId,
      },
    });
  } catch (error) {
    console.error('Error in /api/checkout POST route:', error);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
