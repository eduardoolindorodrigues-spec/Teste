import React from 'react';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { ChevronRight, Clock, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../components/ProductContext';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const { products } = useProducts();

  return (
    <div className="pb-20">
      {/* Promo Banner */}
      <div className="relative h-40 bg-gray-200 w-full overflow-hidden">
        <img 
            src="https://picsum.photos/seed/promo1/800/400" 
            className="w-full h-full object-cover" 
            alt="Promo"
        />
        <div className="absolute bottom-4 left-4 text-white drop-shadow-md">
            <h2 className="text-2xl font-bold">Big Save Days</h2>
            <p className="text-sm">Up to 70% off Tech</p>
        </div>
      </div>

      {/* Categories Circles */}
      <div className="grid grid-cols-4 gap-y-4 gap-x-2 p-4 bg-white">
        {CATEGORIES.slice(0, 8).map(cat => (
          <div key={cat.id} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => navigate('/categories')}>
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl hover:bg-gray-200 transition-colors">
              {cat.icon}
            </div>
            <span className="text-[10px] text-gray-700 font-medium text-center leading-tight">
              {cat.name}
            </span>
          </div>
        ))}
      </div>

      {/* Coupons / Coins Row */}
      <div className="flex gap-2 px-3 py-3 overflow-x-auto hide-scrollbar bg-ali-bg">
        <div className="min-w-[140px] bg-white rounded-lg p-3 flex flex-col justify-between h-20 shadow-sm">
            <div className="font-bold text-sm text-ali-red">AliGenie Coins</div>
            <div className="text-xs text-gray-500">Check in daily</div>
        </div>
        <div className="min-w-[140px] bg-gradient-to-r from-pink-500 to-ali-red rounded-lg p-3 flex flex-col justify-between h-20 shadow-sm text-white">
            <div className="font-bold text-sm">Welcome Deal</div>
            <div className="text-xs bg-white/20 w-fit px-2 py-0.5 rounded-full">$2.00 OFF</div>
        </div>
      </div>

      {/* Flash Deals Section */}
      <div className="bg-white mt-2 p-3">
        <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg italic text-black">Super<span className="text-ali-red">Deals</span></h3>
                <div className="flex items-center gap-1 bg-black text-white px-2 py-0.5 rounded text-xs">
                    <Clock size={12} />
                    <span>02:15:45</span>
                </div>
            </div>
            <div className="flex items-center text-xs text-gray-500">
                View all <ChevronRight size={14} />
            </div>
        </div>
        
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {products.filter(p => p.isFlash).concat(products.slice(0,3)).slice(0, 8).map(product => (
                <div key={product.id} className="min-w-[100px] flex flex-col cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                    <div className="relative w-[100px] h-[100px] rounded-lg overflow-hidden bg-gray-100 mb-2">
                        <img src={product.image} className="w-full h-full object-cover" alt={product.title} />
                        <div className="absolute bottom-0 left-0 right-0 bg-ali-red text-white text-[10px] font-bold text-center py-0.5">
                            -40%
                        </div>
                    </div>
                    <div className="font-bold text-ali-red text-sm">${product.price}</div>
                </div>
            ))}
        </div>
      </div>

      {/* Waterfall Feed */}
      <div className="mt-3 px-2">
        <h3 className="font-bold text-base mb-3 pl-1 flex items-center gap-1">
            <Zap size={16} className="text-ali-yellow fill-ali-yellow" /> 
            More to love
        </h3>
        <div className="grid grid-cols-2 gap-2">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
            {products.slice().reverse().map(product => (
                <ProductCard key={`rev-${product.id}`} product={product} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
