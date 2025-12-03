import React, { useState } from 'react';
import { Search, Camera, Scan, Bell, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TopNav: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center px-3 py-2 gap-3">
        <button className="text-gray-600">
            <Menu size={24} />
        </button>
        
        <form onSubmit={handleSearch} className="flex-1 relative">
            <input 
                type="text" 
                placeholder="I'm shopping for..."
                className="w-full bg-gray-100 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-ali-red transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button 
                type="submit"
                className="absolute right-0 top-0 h-full px-3 flex items-center justify-center bg-ali-red rounded-r-full text-white"
            >
                <Search size={16} />
            </button>
        </form>

        <button className="text-gray-600 relative">
            <Bell size={24} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-ali-red text-white text-[10px] flex items-center justify-center rounded-full border border-white">
                3
            </span>
        </button>
      </div>
    </div>
  );
};

export default TopNav;