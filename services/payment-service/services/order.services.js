import { ORDER_SERVICE_URL } from '../config/env.js';

class OrderService {
  async updateOrderStatus(orderId, status) {
    try {
      const response = await fetch(`${ORDER_SERVICE_URL}/api/v1/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update order status: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`OrderService.updateOrderStatus error for order ${orderId}:`, error);
      throw error;
    }
  }
}

export default new OrderService();
