import React from 'react';
import { useCart } from '../components/CartContext';
import { Trash2, Plus, Minus, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-ali-bg pb-32">
        {/* Header */}
        <div className="bg-white p-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
            <h1 className="text-lg font-bold">Shopping Cart ({cart.length})</h1>
            <button className="text-sm text-gray-600">Manage</button>
        </div>

        {/* Address Stub */}
        <div className="bg-white mt-2 p-3 flex items-center gap-3 text-sm">
            <MapPin size={18} className="text-ali-red" />
            <div className="flex-1">
                <span className="text-gray-500">Deliver to: </span>
                <span className="font-bold">San Francisco, CA</span>
            </div>
        </div>

        {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-20 p-4 text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                     <span className="text-4xl">🛒</span>
                </div>
                <h2 className="text-lg font-bold text-gray-700">Your cart is empty</h2>
                <p className="text-gray-500 text-sm mb-6">Looks like you haven't made your choice yet.</p>
                <button 
                    onClick={() => navigate('/')}
                    className="bg-ali-red text-white px-8 py-2 rounded-full font-bold shadow-lg"
                >
                    Start Shopping
                </button>
            </div>
        ) : (
            <div className="mt-2 space-y-2">
                {cart.map(item => (
                    <div key={item.id} className="bg-white p-3 flex gap-3">
                        {/* Checkbox stub */}
                        <div className="flex items-center">
                             <div className="w-5 h-5 rounded-full border-2 border-ali-red bg-ali-red flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                             </div>
                        </div>
                        
                        <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-between">
                            <h3 className="text-xs text-gray-800 line-clamp-2">{item.title}</h3>
                            <div className="bg-gray-100 w-fit px-2 py-0.5 text-[10px] text-gray-500 rounded mt-1">
                                {item.category}
                            </div>
                            
                            <div className="flex items-end justify-between mt-2">
                                <div className="text-ali-red font-bold">
                                    ${item.price.toFixed(2)}
                                </div>
                                <div className="flex items-center border border-gray-200 rounded">
                                    <button 
                                        onClick={() => item.quantity > 1 ? updateQuantity(item.id, -1) : removeFromCart(item.id)}
                                        className="p-1 text-gray-500"
                                    >
                                        {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                                    </button>
                                    <span className="px-2 text-sm font-medium">{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 text-gray-500"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {/* Checkout Bar */}
        {cart.length > 0 && (
            <div className="fixed bottom-[57px] left-0 right-0 bg-white border-t border-gray-200 p-3 flex items-center justify-between z-40">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full border-2 border-ali-red bg-ali-red flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-sm text-gray-500">All</span>
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <div className="text-xs text-gray-500">Total</div>
                        <div className="text-ali-red font-bold text-lg leading-none">${cartTotal.toFixed(2)}</div>
                    </div>
                    <button className="bg-ali-red text-white font-bold px-8 py-2 rounded-full shadow-lg">
                        Checkout ({cart.length})
                    </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default Cart;