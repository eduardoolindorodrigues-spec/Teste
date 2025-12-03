import React from 'react';
import { Product } from '../types';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col"
    >
      <div className="relative aspect-square">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover"
        />
        {product.isChoice && (
          <div className="absolute top-0 left-0 bg-ali-yellow text-black text-[10px] font-bold px-2 py-0.5 rounded-br-lg z-10">
            Choice
          </div>
        )}
      </div>
      
      <div className="p-2 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xs text-gray-800 line-clamp-2 leading-tight mb-1">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-1 mb-1">
             {product.isFlash ? (
                <span className="bg-ali-red/10 text-ali-red text-[10px] px-1 rounded">Flash Deal</span>
             ) : (
                <span className="bg-gray-100 text-gray-500 text-[10px] px-1 rounded">Free shipping</span>
             )}
          </div>
        </div>

        <div>
            <div className="flex items-baseline gap-1">
                <span className="text-ali-red text-xs font-bold">$</span>
                <span className="text-ali-red text-lg font-bold leading-none">{Math.floor(product.price)}</span>
                <span className="text-ali-red text-xs font-bold">.{Math.round((product.price % 1) * 100).toString().padEnd(2, '0')}</span>
            </div>
            
            <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-400 text-[10px] line-through decoration-gray-400">
                    ${product.originalPrice}
                </span>
                <span className="text-gray-500 text-[10px]">{product.sold}+ sold</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;