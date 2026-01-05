import React, { useState, useEffect, useCallback } from 'react';
import { Product, CartItem, Order, Category } from './types';
import { INITIAL_PRODUCTS, ADMIN_PASSCODE } from './constants';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { AdminPanel } from './components/AdminPanel';
import { Button } from './components/ui/Button';
import { generateOrderNotification } from './services/geminiService';

const App: React.FC = () => {
  // State initialization with Persistence (Local Storage as our Database)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kuku_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kuku_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [notification, setNotification] = useState<string | null>(null);

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('kuku_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kuku_orders', JSON.stringify(orders));
  }, [orders]);

  // Actions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setNotification(`Added ${product.name} to basket!`);
    setTimeout(() => setNotification(null), 3000);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    
    // In a real app, this would show a form. Let's simulate a quick purchase for testing.
    const customerName = "Sample Customer";
    const phoneNumber = "0712 345 678";
    
    const totalPrice = cart.reduce((total, item) => {
      let p = item.price * item.quantity;
      if (item.id === '1' && item.quantity >= 11) {
        p = item.price * (item.quantity - Math.floor(item.quantity / 11));
      } else if (item.id === '2' && item.quantity >= 20) {
        p *= 0.95;
      } else if (item.id === '5' && item.quantity >= 55) {
        p = item.price * (item.quantity - (Math.floor(item.quantity / 55) * 5));
      }
      return total + p;
    }, 0);

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      customerName,
      phoneNumber,
      items: [...cart],
      totalPrice,
      status: 'pending',
      createdAt: Date.now()
    };

    // Update stock
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.id === p.id);
      if (cartItem) return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      return p;
    }));

    setOrders(prev => [...prev, newOrder]);
    
    // AI Notification
    const smsMessage = await generateOrderNotification(newOrder);
    const recipients = ["+254722950215", "+254704873274"];
    
    console.log(`SENDING NOTIFICATION TO: ${recipients.join(", ")}`);
    console.log("MESSAGE CONTENT:", smsMessage);
    
    alert(`Order Placed Successfully!\n\nSMS notification sent to:\n1. ${recipients[0]}\n2. ${recipients[1]}\n\nMessage: "${smsMessage}"`);

    setCart([]);
    setIsCartOpen(false);
    setIsCheckingOut(false);
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-green-600 p-2 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h1 className="text-xl font-black text-green-800 tracking-tight uppercase">Essy's Farm to Table</h1>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsAdminOpen(true)}
                className="text-gray-400 hover:text-green-600 transition-colors p-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <button 
                className="relative p-2 text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-yellow-500 rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero & Filters */}
      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Farm Fresh Selection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">From our chickens to our avocados, get organic quality delivered straight from Essy's farm to your table.</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {['All', ...Object.values(Category)].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-2xl text-sm font-semibold transition-all shadow-sm ${
                activeCategory === cat 
                ? 'bg-green-600 text-white' 
                : 'bg-white text-gray-600 hover:bg-green-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </main>

      {/* Floating Notifications */}
      {notification && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-green-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-medium">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {notification}
          </div>
        </div>
      )}

      {/* Components */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {isAdminOpen && (
        <AdminPanel 
          products={products}
          orders={orders}
          onUpdateProduct={updateProduct}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">© 2024 Essy's Farm to Table. Proudly Kenyan 🇰🇪</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="text-gray-400 hover:text-green-600 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-green-600 text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-green-600 text-sm">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;