export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface MenuItem {
  id: string;
  name: string;
  englishName: string;
  description: string;
  price: number;
  category: 'beverages' | 'desserts' | 'mains' | 'specials';
  image: string;
  tags?: string[];
  isPopular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  note?: string;
  selectedModifiers?: string[];
}

export interface Order {
  id: string;
  tableNumber: number;
  items: CartItem[];
  status: OrderStatus;
  createdAt: string;
  total: number;
  specialInstructions?: string;
}

export interface RestaurantTable {
  id: number;
  name: string;
  status: 'empty' | 'ordering' | 'waiting' | 'dining' | 'needs-cleaning';
  currentOrderId?: string;
  capacity: number;
}

export interface DailyMetrics {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  peakHour: string;
}
