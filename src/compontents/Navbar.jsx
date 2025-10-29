import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Home, User, LogOut } from "lucide-react";

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // 🛒 Update cart count
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCartCount(count);
  };

  // 👤 Check login status
  const checkLoginStatus = () => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("userInfo");
    setIsLoggedIn(!!(token && user));
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    localStorage.removeItem("cart");

    // Trigger UI updates
    window.dispatchEvent(new Event("userUpdated"));
    window.dispatchEvent(new Event("cartUpdated"));

    setIsLoggedIn(false);
    setCartCount(0);
    navigate("/login");
  };

  // ✅ useEffect cleaned — removed forced redirect
  useEffect(() => {
    updateCartCount();
    checkLoginStatus();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("userUpdated", checkLoginStatus);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("userUpdated", checkLoginStatus);
    };
  }, []);

  return (
    <nav className="bg-black text-[#FFD700] p-4 border-b-4 border-[#FFD700] shadow-lg flex justify-between items-center">
      <h1 className="text-3xl font-extrabold tracking-wide">
        QUALITY <span className="text-white">GARMENTS</span>
      </h1>

      <div className="flex items-center space-x-6 text-lg font-semibold">
        <Link to="/" className="hover:text-white flex items-center gap-2">
          <Home size={20} /> Home
        </Link>

        <Link to="/cart" className="hover:text-white flex items-center gap-2 relative">
          <ShoppingCart size={20} /> Cart
          {cartCount > 0 && (
            <span className="ml-1 bg-red-600 text-white rounded-full px-2 text-xs absolute -top-2 -right-3">
              {cartCount}
            </span>
          )}
        </Link>

        {isLoggedIn ? (
          <button onClick={handleLogout} className="hover:text-white flex items-center gap-2">
            <LogOut size={20} /> Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="hover:text-white flex items-center gap-2">
              <User size={20} /> Login
            </Link>
            <Link to="/signup" className="hover:text-white flex items-center gap-2">
              <User size={20} /> Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
