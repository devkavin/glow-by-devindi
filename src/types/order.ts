export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface CustomOrder {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  size: string;
  waxType: string;
  mood: string;
  fragranceNotes: string;
  jarStyle: string;
  labelDetails: string;
  quantity: number;
  occasion: string;
  budgetRange: string;
  deliveryDate: string;
  message: string;
  status: 'received' | 'consulting' | 'production' | 'completed';
  createdAt: string;
}
