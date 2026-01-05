
import React, { useState } from 'react';
import { Product, Order, Category } from '../types';
import { Button } from './ui/Button';
import { CURRENCY } from '../constants';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onUpdateProduct: (product: Product) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  orders,
  onUpdateProduct,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handlePriceChange = (id: string, newPrice: string) => {
    const val = parseInt(newPrice) || 0;
    const prod = products.find(p => p.id === id);
    if (prod) {
      onUpdateProduct({ ...prod, price: val });
    }
  };

  const handleStockChange = (id: string, newStock: string) => {
    const val = parseInt(newStock) || 0;
    const prod = products.find(p => p.id === id);
    if (prod) {
      onUpdateProduct({ ...prod, stock: val });
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900 bg-opacity-75 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-4xl h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-6 bg-green-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold">Farm Manager</h2>
            <div className="flex bg-white/10 rounded-xl p-1">
              <button 
                className={`px-4 py-1.5 rounded-lg text-sm transition-colors ${activeTab === 'inventory' ? 'bg-white text-green-600' : 'text-white'}`}
                onClick={() => setActiveTab('inventory')}
              >
                Stock & Prices
              </button>
              <button 
                className={`px-4 py-1.5 rounded-lg text-sm transition-colors ${activeTab === 'orders' ? 'bg-white text-green-600' : 'text-white'}`}
                onClick={() => setActiveTab('orders')}
              >
                Orders
              </button>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 bg-gray-50">
          {activeTab === 'inventory' ? (
            <div className="grid gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <img src={product.image} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-xs text-gray-400">{product.category}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <label className="text-[10px] text-gray-400 uppercase font-bold mb-1">Price ({CURRENCY})</label>
                      <input 
                        type="number"
                        value={product.price}
                        onChange={(e) => handlePriceChange(product.id, e.target.value)}
                        className="border border-gray-200 rounded-lg px-2 py-1 w-24 focus:ring-2 focus:ring-green-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] text-gray-400 uppercase font-bold mb-1">Stock</label>
                      <input 
                        type="number"
                        value={product.stock}
                        onChange={(e) => handleStockChange(product.id, e.target.value)}
                        className="border border-gray-200 rounded-lg px-2 py-1 w-20 focus:ring-2 focus:ring-green-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-20 text-gray-400">No orders placed yet.</div>
              ) : (
                orders.sort((a,b) => b.createdAt - a.createdAt).map(order => (
                  <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-800">{order.customerName}</h3>
                        <p className="text-sm text-green-600 font-medium">{order.phoneNumber}</p>
                        <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-gray-900">{CURRENCY} {order.totalPrice.toLocaleString()}</span>
                        <div className="mt-1">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-gray-50 pt-3 flex flex-wrap gap-2">
                      {order.items.map((item, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-lg">
                          {item.quantity}x {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
