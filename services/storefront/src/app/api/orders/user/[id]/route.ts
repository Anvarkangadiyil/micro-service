import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: RouteContext<'/api/orders/user/[id]'>) {
  try {
    const { id } = await params;
    const res = await fetch(`${process.env.ORDER_SERVICE_URL}/api/v1/orders/user/${id}`);
    if (!res.ok) return NextResponse.json({ error: 'Not found' }, { status: res.status });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
