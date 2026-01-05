import { Category, Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Improved Kienyeji (Mature)',
    description: 'Organic, healthy mature kienyeji chicken. Weight approx 1.8kg - 2.2kg.',
    price: 1200,
    category: Category.KIENYEJI,
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=400',
    stock: 50,
    bulkDiscountThreshold: 10,
    bulkDiscountLabel: 'Buy 10, get 1 free'
  },
  {
    id: '2',
    name: 'Broiler (Full Grown)',
    description: 'Fast-growing broiler chicken, ready for the kitchen. Tender and juicy.',
    price: 650,
    category: Category.BROILER,
    image: 'https://images.unsplash.com/photo-1588722513296-654876b5003c?auto=format&fit=crop&q=80&w=400',
    stock: 200,
    bulkDiscountThreshold: 20,
    bulkDiscountLabel: '5% discount on 20+'
  },
  {
    id: '3',
    name: 'Kienyeji Eggs (Full Tray)',
    description: '30 pieces of organic Kienyeji eggs. Farm fresh daily.',
    price: 600,
    category: Category.EGGS,
    image: 'https://images.unsplash.com/photo-1582721478779-0ae163c05a60?auto=format&fit=crop&q=80&w=400',
    stock: 30
  },
  {
    id: '4',
    name: 'Layers (Pullets)',
    description: 'Point-of-lay pullets (18-20 weeks). High productivity breeds.',
    price: 950,
    category: Category.LAYERS,
    image: 'https://images.unsplash.com/photo-1621251662922-8302f3066a33?auto=format&fit=crop&q=80&w=400',
    stock: 100
  },
  {
    id: '5',
    name: 'Hass Avocados (Large)',
    description: 'Creamy, export-quality Hass avocados. Rich in healthy fats and farm-fresh.',
    price: 40,
    category: Category.PRODUCE,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=400',
    stock: 500,
    bulkDiscountThreshold: 50,
    bulkDiscountLabel: 'Buy 50, get 5 free'
  },
  {
    id: '6',
    name: 'Avocado Bulk Bag (10kg)',
    description: 'Wholesale bag of mixed grade avocados, perfect for families or small businesses.',
    price: 1500,
    category: Category.PRODUCE,
    image: 'https://images.unsplash.com/photo-1601039641847-7857b994d701?auto=format&fit=crop&q=80&w=400',
    stock: 25
  }
];

export const CURRENCY = 'KES';
export const ADMIN_PASSCODE = 'mama123';