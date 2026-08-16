import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: RouteContext<'/api/users/[id]'>) {
  try {
    const { id } = await params;
    const res = await fetch(`${process.env.USER_SERVICE_URL}/user/${id}`);
    if (!res.ok) return NextResponse.json({ error: 'Not found' }, { status: res.status });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteContext<'/api/users/[id]'>) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${process.env.USER_SERVICE_URL}/user/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
