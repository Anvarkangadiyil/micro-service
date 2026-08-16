export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  _id: number;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled';
}
