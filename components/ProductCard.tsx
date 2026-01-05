
import React from 'react';
import { Product } from '../types';
import { Button } from './ui/Button';
import { CURRENCY } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        {product.bulkDiscountLabel && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            {product.bulkDiscountLabel}
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full uppercase">
            {product.category}
          </span>
          <span className="text-lg font-bold text-gray-900">
            {CURRENCY} {product.price.toLocaleString()}
          </span>
        </div>
        
        <h3 className="text-base font-semibold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4 flex-grow line-clamp-2">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className={`text-xs ${product.stock > 0 ? 'text-gray-400' : 'text-red-500'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
          <Button 
            size="sm" 
            onClick={() => onAddToCart(product)}
            disabled={product.stock <= 0}
            className="rounded-lg"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};
