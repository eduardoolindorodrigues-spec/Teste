import React from 'react';
import { Home, Grid, ShoppingCart, User, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from './CartContext';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/categories' },
    { icon: Sparkles, label: 'Genie', path: '/genie', highlight: true }, // AI Feature
    { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: cartCount },
    { icon: User, label: 'Account', path: '/account' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="flex justify-around items-end h-14 pb-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center w-full h-full relative ${isActive ? 'text-ali-red' : 'text-gray-500'}`}
            >
              {item.highlight ? (
                  <div className={`p-2 rounded-full -mt-6 shadow-lg border-2 border-white transition-transform ${isActive ? 'bg-ali-red text-white scale-110' : 'bg-gray-800 text-ali-yellow'}`}>
                      <Icon size={24} fill={isActive ? "currentColor" : "none"} />
                  </div>
              ) : (
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              )}
              
              <span className={`text-[10px] mt-0.5 ${item.highlight ? 'font-bold' : ''}`}>{item.label}</span>

              {item.badge && item.badge > 0 && (
                <span className="absolute top-1 right-3 min-w-[16px] h-4 bg-ali-red text-white text-[10px] flex items-center justify-center rounded-full px-1 border border-white">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;