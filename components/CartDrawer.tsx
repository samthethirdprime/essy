import React from 'react';
import { CartItem } from '../types';
import { CURRENCY } from '../constants';
import { Button } from './ui/Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
  onCheckout
}) => {
  const calculateTotal = () => {
    return items.reduce((total, item) => {
      let price = item.price * item.quantity;
      
      // Bulk Discount Logic
      if (item.id === '1' && item.quantity >= 10) {
        // Buy 10, get 1 free (charge for 10 units out of every 11)
        price = item.price * (item.quantity - Math.floor(item.quantity / 11));
      } else if (item.id === '2' && item.quantity >= 20) {
        // 5% discount
        price = price * 0.95;
      } else if (item.id === '5' && item.quantity >= 50) {
        // Buy 50, get 5 free (charge for 50 units out of every 55)
        price = item.price * (item.quantity - (Math.floor(item.quantity / 55) * 5));
      }
      
      return total + price;
    }, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col animate-slide-left">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Your Basket</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-lg">Your basket is empty</p>
              <Button variant="ghost" className="mt-4" onClick={onClose}>Continue Shopping</Button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 group">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{CURRENCY} {item.price.toLocaleString()}</p>
                  
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-1 text-gray-500 hover:text-green-600"
                      >
                        -
                      </button>
                      <span className="px-2 py-1 text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-1 text-gray-500 hover:text-green-600"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {CURRENCY} {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                  
                  {/* Discount Displays */}
                  {item.id === '1' && item.quantity >= 11 && (
                    <div className="mt-1 text-[10px] text-green-600 font-bold">
                      🎉 Bulk Discount Applied: {Math.floor(item.quantity / 11)} free kuku!
                    </div>
                  )}
                  {item.id === '2' && item.quantity >= 20 && (
                    <div className="mt-1 text-[10px] text-green-600 font-bold">
                      🎉 5% Bulk Discount Applied!
                    </div>
                  )}
                  {item.id === '5' && item.quantity >= 55 && (
                    <div className="mt-1 text-[10px] text-green-600 font-bold">
                      🎉 Bulk Discount Applied: {Math.floor(item.quantity / 55) * 5} free avocados!
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-gray-500 text-sm">
                <span>Subtotal</span>
                <span>{CURRENCY} {items.reduce((a, b) => a + b.price * b.quantity, 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600 text-sm font-medium">
                <span>Discounts</span>
                <span>- {CURRENCY} {(items.reduce((a, b) => a + b.price * b.quantity, 0) - calculateTotal()).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total Payable</span>
                <span>{CURRENCY} {calculateTotal().toLocaleString()}</span>
              </div>
            </div>
            <Button className="w-full py-4 text-lg rounded-2xl" onClick={onCheckout}>
              Place Order
            </Button>
            <p className="text-[10px] text-center text-gray-400 mt-4">
              By clicking "Place Order", you agree to our delivery terms. Payment is M-PESA or Cash on Delivery.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};