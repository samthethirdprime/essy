export enum Category {
  KIENYEJI = 'Kienyeji',
  BROILER = 'Broiler',
  LAYERS = 'Layers',
  EGGS = 'Eggs',
  FEED = 'Feed',
  PRODUCE = 'Produce'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  stock: number;
  bulkDiscountThreshold?: number;
  bulkDiscountLabel?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: number;
}