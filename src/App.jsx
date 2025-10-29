import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './compontents/Navbar'; // ✅ spelling fixed from compontents → components
import Home from './pages/Home';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Order from './pages/Order';
import Ordered from './pages/Ordered';
import Signup from './pages/Register'; // ✅ your signup page

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />
          <Route path="/ordered" element={<Ordered />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
