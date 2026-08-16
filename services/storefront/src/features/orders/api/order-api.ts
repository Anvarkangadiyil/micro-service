import { Order } from '../types/order.types';

const API_BASE = '/api/orders';

export const orderApi = {
  getAllOrders: async (): Promise<Order[]> => {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },
  getOrderById: async (id: string): Promise<Order> => {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch order');
    return res.json();
  },
  getOrdersByUserId: async (userId: string): Promise<Order[]> => {
    const res = await fetch(`${API_BASE}/user/${userId}`);
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  }
};
