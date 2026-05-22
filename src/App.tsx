import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgetPassword from './pages/ForgetPassword';
import ProductListing from './pages/ProductListing';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Address from './pages/Address';
import OrderDetails from './pages/OrderDetails';
import BottomNav from './components/BottomNav';

const AppContent = () => {
  const location = useLocation();
  const authPaths = ['/login', '/signup', '/forget-password'];
  const showNav = !authPaths.includes(location.pathname);

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-gray-50 max-w-md mx-auto shadow-xl relative">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/products" element={<ProductListing />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/address" element={<Address />} />
        <Route path="/order/:id" element={<OrderDetails />} />
      </Routes>
      {showNav && <BottomNav />}
    </div>
  );
};

function App() {
  return (
    <StoreProvider>
      <Router>
        <AppContent />
      </Router>
    </StoreProvider>
  );
}

export default App;
