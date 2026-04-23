import React from 'react';
import { Product } from '../../api/productService';
import { Typography } from '../atoms/Typography';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400">No Image</div>
        )}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Typography variant="h3" className="line-clamp-1 flex-1 mr-2">
            {product.title}
          </Typography>
          <Typography variant="h3" className="text-indigo-600 whitespace-nowrap">
            ${product.price.toLocaleString()}
          </Typography>
        </div>
        <Typography variant="small" className="line-clamp-2 mb-4">
          {product.description}
        </Typography>
        <button className="w-full bg-gray-50 text-indigo-600 font-semibold py-2 rounded-lg border border-indigo-100 hover:bg-indigo-600 hover:text-white transition-colors duration-200">
          View Details
        </button>
      </div>
    </div>
  );
};
