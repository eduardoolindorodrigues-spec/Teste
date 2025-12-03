import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Account from './pages/Account';
import GenieSearch from './pages/GenieSearch';
import Admin from './pages/Admin';
import BottomNav from './components/BottomNav';
import TopNav from './components/TopNav';
import { CartProvider } from './components/CartContext';
import { ProductProvider } from './components/ProductContext';

const App: React.FC = () => {
  return (
    <ProductProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
            <Routes>
               {/* Routes with TopNav */}
               <Route path="/" element={<><TopNav /><Home /><BottomNav /></>} />
               <Route path="/search" element={<><TopNav /><Home /><BottomNav /></>} /> 
               <Route path="/categories" element={<><TopNav /><Home /><BottomNav /></>} /> 
               
               {/* Routes without TopNav or specific headers */}
               <Route path="/product/:id" element={<ProductDetail />} />
               <Route path="/cart" element={<><Cart /><BottomNav /></>} />
               <Route path="/account" element={<><Account /><BottomNav /></>} />
               <Route path="/genie" element={<><GenieSearch /><BottomNav /></>} />
               
               {/* Admin Route */}
               <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </ProductProvider>
  );
};

export default App;
