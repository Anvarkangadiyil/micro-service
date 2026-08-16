import { Badge } from '@/components/ui/badge';
import { Order } from '../types/order.types';

interface OrderStatusBadgeProps {
  status: Order['status'];
}

export const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  const statusStyles = {
    pending: 'bg-amber-100 text-amber-800 hover:bg-amber-100/80',
    completed: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100/80',
    cancelled: 'bg-stone-100 text-stone-500 hover:bg-stone-100/80',
  };

  return (
    <Badge variant="secondary" className={`${statusStyles[status]} border-none capitalize`}>
      {status}
    </Badge>
  );
};
