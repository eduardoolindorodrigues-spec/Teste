import React from 'react';
import { Settings, MessageSquare, CreditCard, Heart, Star, User, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Account: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-ali-bg pb-20">
        {/* Header Background */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 h-32 relative">
             <div className="absolute top-4 right-4 flex gap-4 text-white">
                 <Settings size={20} />
                 <MessageSquare size={20} />
             </div>
        </div>
        
        {/* Profile Card */}
        <div className="px-4 -mt-10 mb-4">
            <div className="bg-white rounded-lg p-4 shadow-sm flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-400">
                    <User size={32} />
                </div>
                <div>
                    <h2 className="font-bold text-lg">Shopper123</h2>
                    <div className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full inline-block">Silver Member</div>
                </div>
            </div>
        </div>

        {/* Orders Section */}
        <div className="bg-white mx-4 rounded-lg p-4 shadow-sm mb-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">My Orders</h3>
                <span className="text-xs text-gray-500">View All &gt;</span>
            </div>
            <div className="flex justify-between">
                {[
                    { icon: CreditCard, label: 'Unpaid' },
                    { icon: User, label: 'To Ship' },
                    { icon: User, label: 'Shipped' }, // Mock icons
                    { icon: Star, label: 'Review' }
                ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                        <item.icon className="text-gray-600" size={24} />
                        <span className="text-xs text-gray-600">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Services */}
        <div className="bg-white mx-4 rounded-lg p-4 shadow-sm">
             <h3 className="font-bold text-gray-800 mb-4">Services</h3>
             <div className="grid grid-cols-4 gap-4">
                {[
                    { icon: Heart, label: 'Wishlist', color: 'text-pink-500' },
                    { icon: Star, label: 'Coupons', color: 'text-orange-500' },
                    { icon: User, label: 'Help', color: 'text-blue-500' },
                    { icon: Settings, label: 'Settings', color: 'text-gray-500' },
                ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                        <div className={`w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center ${item.color}`}>
                            <item.icon size={20} />
                        </div>
                        <span className="text-xs text-gray-600">{item.label}</span>
                    </div>
                ))}
                
                {/* Admin Entry Point */}
                <div className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => navigate('/admin')}>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-800">
                        <Lock size={20} />
                    </div>
                    <span className="text-xs text-gray-600">Admin Panel</span>
                </div>
             </div>
        </div>
    </div>
  );
};

export default Account;
