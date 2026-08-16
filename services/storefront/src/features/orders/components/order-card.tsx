import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Order } from '../types/order.types';
import { OrderStatusBadge } from './order-status-badge';

interface OrderCardProps {
  order: Order;
}

export const OrderCard = ({ order }: OrderCardProps) => {
  return (
    <Card className="border-stone-200 overflow-hidden">
      <CardHeader className="bg-stone-50 flex flex-row items-center justify-between py-4">
        <div>
          <p className="text-sm text-stone-500">Order #{order._id}</p>
          <p className="font-medium text-stone-900">${order.totalAmount.toFixed(2)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </CardHeader>
      <CardContent className="py-4">
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <span className="text-stone-600">Product {item.productId} x {item.quantity}</span>
              <span className="text-stone-900">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
