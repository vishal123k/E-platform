import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated")); // update Navbar
  };

  const handleQuantityChange = (_id, newQty) => {
    const updatedCart = cart.map((item) =>
      item._id === _id ? { ...item, quantity: Math.max(1, newQty) } : item
    );
    updateCart(updatedCart);
  };

  const handleRemove = (_id) => {
    const updatedCart = cart.filter((item) => item._id !== _id);
    updateCart(updatedCart);
  };

  const handleCheckout = (item) => {
    localStorage.setItem("checkoutItem", JSON.stringify(item));
    // Optional: remove item from cart after checkout
    const updatedCart = cart.filter((i) => i._id !== item._id);
    updateCart(updatedCart);
    navigate("/order");
  };

  const handleCheckoutAll = () => {
    localStorage.removeItem("checkoutItem");
    localStorage.setItem("checkoutItems", JSON.stringify(cart)); // ✅ Save all items
    navigate("/order"); // ✅ Do not clear cart
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-md border border-gray-200 p-5 mb-6"
            >
              <div className="flex flex-col md:flex-row items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl"
                />
                <div className="flex-1 ml-0 md:ml-6 mt-3 md:mt-0 text-center md:text-left">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-2">₹{item.price}</p>
                  <div className="flex justify-center md:justify-start items-center gap-3 mb-2">
                    <button
                      onClick={() =>
                        handleQuantityChange(item._id, item.quantity - 1)
                      }
                      className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="text-lg font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleQuantityChange(item._id, item.quantity + 1)
                      }
                      className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-gray-700 font-medium mb-3">
                    Subtotal: ₹{item.price * item.quantity}
                  </p>
                  <div className="flex justify-center md:justify-start gap-3">
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-sm"
                    >
                      Remove
                    </button>
                    <button
                      onClick={() => handleCheckout(item)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm"
                    >
                      Checkout This
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center mt-8 bg-gray-50 p-6 rounded-2xl shadow-inner">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
              Total (All Items): ₹{total}
            </h3>
            <button
              onClick={handleCheckoutAll}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md"
            >
              Proceed with All Items
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
