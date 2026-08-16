import { useState, useEffect } from 'react';
import { Order } from '../types/order.types';
import { orderApi } from '../api/order-api';
import { useAuth } from '@/features/auth';

export const useOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?._id) return;

    const fetchOrders = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await orderApi.getOrdersByUserId(user._id);
        setOrders(data);
      } catch (err) {
        setError('Failed to load orders');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user?._id]);

  return { orders, isLoading, error };
};
