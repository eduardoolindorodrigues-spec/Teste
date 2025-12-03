import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../components/CartContext';
import { useProducts } from '../components/ProductContext';
import { ChevronLeft, Share2, MoreHorizontal, Star, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { generateProductSalesPitch } from '../services/geminiService';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProducts();
  
  const product = products.find(p => p.id === id);
  
  const [activeImage, setActiveImage] = useState(0);
  const [aiDescription, setAiDescription] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="p-10 text-center">Product not found</div>;

  const handleAiPitch = async () => {
    setIsLoadingAi(true);
    const pitch = await generateProductSalesPitch(product);
    setAiDescription(pitch);
    setIsLoadingAi(false);
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center p-3 bg-gradient-to-b from-black/30 to-transparent pointer-events-none">
        <button onClick={() => navigate(-1)} className="bg-black/40 text-white p-2 rounded-full backdrop-blur-sm pointer-events-auto">
            <ChevronLeft size={24} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
            <button className="bg-black/40 text-white p-2 rounded-full backdrop-blur-sm">
                <Share2 size={20} />
            </button>
            <button className="bg-black/40 text-white p-2 rounded-full backdrop-blur-sm">
                <MoreHorizontal size={20} />
            </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative bg-white aspect-square">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
            1/5
        </div>
      </div>

      {/* Price & Title */}
      <div className="bg-white p-3 mb-2">
        <div className="flex items-baseline gap-2">
            <span className="text-ali-red font-bold text-2xl">${Math.floor(product.price)}<span className="text-sm">.{Math.round((product.price % 1) * 100).toString().padEnd(2, '0')}</span></span>
            <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
            <span className="bg-pink-100 text-ali-red text-xs px-1 py-0.5 font-bold rounded">-{(100 - (product.price/product.originalPrice)*100).toFixed(0)}%</span>
        </div>
        
        <h1 className="text-gray-900 text-sm font-medium mt-2 leading-snug">
            {product.title}
        </h1>

        <div className="flex items-center gap-1 mt-2">
            <Star size={12} className="fill-black text-black" />
            <span className="text-xs font-bold">{product.rating}</span>
            <span className="text-xs text-gray-500 mx-1">·</span>
            <span className="text-xs text-gray-500">{product.sold} sold</span>
        </div>
      </div>

      {/* AI Feature */}
      <div className="bg-white p-3 mb-2 border-t border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold flex items-center gap-1 text-purple-600">
                <Sparkles size={16} /> Genie Insight
            </h3>
            {!aiDescription && (
                <button 
                    onClick={handleAiPitch}
                    disabled={isLoadingAi}
                    className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium"
                >
                    {isLoadingAi ? 'Thinking...' : 'Generate Pitch'}
                </button>
            )}
        </div>
        
        {aiDescription && (
             <div className="bg-purple-50 p-3 rounded-lg text-sm text-gray-700 italic border border-purple-100 animate-fade-in">
                "{aiDescription}"
             </div>
        )}
        {!aiDescription && !isLoadingAi && (
            <p className="text-xs text-gray-400">Tap to get an AI-generated quick summary of why you need this.</p>
        )}
      </div>

      {/* Delivery */}
      <div className="bg-white p-3 mb-2">
         <div className="flex items-start gap-3">
             <div className="mt-1"><Truck size={16} className="text-gray-600" /></div>
             <div>
                 <div className="text-sm font-bold text-gray-800">Free Shipping</div>
                 <div className="text-xs text-gray-500">Delivery by {new Date(Date.now() + 86400000 * 14).toLocaleDateString()}</div>
             </div>
         </div>
      </div>

      {/* Protection */}
      <div className="bg-white p-3 mb-2">
         <div className="flex items-start gap-3">
             <div className="mt-1"><ShieldCheck size={16} className="text-gray-600" /></div>
             <div>
                 <div className="text-sm font-bold text-gray-800">Buyer Protection</div>
                 <div className="text-xs text-gray-500">Get a refund if the item arrives late or not as described.</div>
             </div>
         </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 flex items-center z-50 pb-safe">
        <div className="flex flex-col items-center px-4">
             <div className="text-xs text-gray-600">Store</div>
        </div>
        <div className="flex flex-col items-center px-4">
             <div className="text-xs text-gray-600">Chat</div>
        </div>
        <div className="flex-1 flex gap-2 ml-2">
            <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-ali-orange text-white font-bold py-3 rounded-full text-sm"
            >
                Add to Cart
            </button>
            <button className="flex-1 bg-ali-red text-white font-bold py-3 rounded-full text-sm">
                Buy Now
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
