import React, { useState } from 'react';
import { Sparkles, Send, Search } from 'lucide-react';
import { getAIProductRecommendation } from '../services/geminiService';
import { useProducts } from '../components/ProductContext';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

const GenieSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Product[] | null>(null);
  const { products } = useProducts();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResults(null);
    
    // Pass current products to the service
    const productIds = await getAIProductRecommendation(query, products);
    
    const matchedProducts = products.filter(p => productIds.includes(p.id));
    setResults(matchedProducts);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-ali-bg pb-20">
      <div className="bg-gradient-to-b from-purple-700 to-purple-500 p-6 text-white rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-2 mb-4">
            <Sparkles className="animate-pulse" />
            <h1 className="text-2xl font-bold">Genie Shopper</h1>
        </div>
        <p className="text-white/80 text-sm mb-6">Describe what you're looking for (e.g., "A gift for my gamer boyfriend" or "Summer outfit under $20")</p>
        
        <form onSubmit={handleSearch} className="relative">
            <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask the Genie..."
                className="w-full p-4 pr-12 rounded-2xl text-gray-900 shadow-xl focus:ring-4 focus:ring-purple-300 focus:outline-none"
            />
            <button 
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-ali-red text-white p-2 rounded-xl aspect-square flex items-center justify-center disabled:opacity-50"
            >
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send size={20} />}
            </button>
        </form>
      </div>

      <div className="p-4">
        {results && results.length > 0 && (
            <>
                <h3 className="font-bold text-gray-700 mb-3">Genie's Picks for You</h3>
                <div className="grid grid-cols-2 gap-3">
                    {results.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </>
        )}

        {results && results.length === 0 && !loading && (
             <div className="text-center text-gray-500 mt-10">
                 <Search size={48} className="mx-auto mb-2 text-gray-300" />
                 <p>Genie couldn't find anything specifically for that.</p>
                 <p className="text-xs">Try searching for generic terms like "shoes" or "tech".</p>
             </div>
        )}

        {!results && !loading && (
            <div className="mt-8">
                <h3 className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">Trending Prompts</h3>
                <div className="flex flex-wrap gap-2">
                    {["Gifts for dad", "Wireless gadgets", "Cheap home decor", "Winter fashion"].map(tag => (
                        <button 
                            key={tag}
                            onClick={() => { setQuery(tag); }}
                            className="bg-white px-4 py-2 rounded-full text-sm text-gray-600 shadow-sm border border-gray-100 hover:border-purple-300 transition-colors"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default GenieSearch;
