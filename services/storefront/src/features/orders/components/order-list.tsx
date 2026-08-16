'use client';

import { useOrders } from '../hooks/use-orders';
import { OrderCard } from './order-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const OrderList = () => {
  const { orders, isLoading, error } = useOrders();

  if (isLoading) {
    return <div className="text-center py-12 text-stone-500 font-light">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">{error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-stone-50 rounded-lg border border-stone-100">
        <h3 className="font-serif text-xl text-stone-900 mb-2">No orders yet</h3>
        <p className="text-stone-500 mb-6">When you place an order, it will appear here.</p>
        <Link href="/products">
          <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-none">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order._id} order={order} />
      ))}
    </div>
  );
};
