import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [gst, setGst] = useState(0.08);
  const [loading, setLoading] = useState(false); // full-page loader state

  useEffect(() => {
    const singleItem = JSON.parse(localStorage.getItem("checkoutItem"));
    setCart(singleItem ? [singleItem] : JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  useEffect(() => {
    const fetchGst = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/orders/tax-on-product/India");
        const data = await res.json();
        if (data.tax) setGst(data.tax);
      } catch (err) {
        console.log("Failed to fetch GST", err);
      }
    };
    fetchGst();
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const grandTotal = total + total * gst;

  const handlePlaceOrder = async () => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    const token = localStorage.getItem("token");

    if (!user || !token) {
      alert("Please login first");
      navigate("/login");
      return;
    }
    if (!address.trim()) {
      alert("Please enter a delivery address");
      return;
    }

    const orderData = {
      userId: user._id,
      products: cart.map((item) => ({ productId: item._id, quantity: item.quantity || 1 })),
      address,
      totalAmount: grandTotal,
      gst,
    };

    try {
      setLoading(true); // ✅ show full-page loader
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        localStorage.removeItem("cart");
        localStorage.removeItem("checkoutItem");

        // ✅ wait 1.5s before navigating
        setTimeout(() => {
          setLoading(false);
          navigate("/ordered");
        }, 1500);
      } else {
        const data = await res.json();
        setLoading(false);
        alert(data.message || "Failed to place order");
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="relative">
      {/* Full-page loader overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="text-white text-xl font-bold animate-pulse">
            Placing your order...
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">🧾 Order Summary</h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No items to order.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item._id} className="flex items-center justify-between border-b border-gray-200 py-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-800">₹{item.price * item.quantity}</p>
              </div>
            ))}

            <div className="mt-6 border-t border-gray-200 pt-4">
              <p className="font-medium text-gray-700 mb-1">Subtotal: ₹{total.toFixed(2)}</p>
              <p className="font-medium text-gray-700 mb-1">
                GST ({(gst * 100).toFixed(0)}%): ₹{(total * gst).toFixed(2)}
              </p>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Total: ₹{grandTotal.toFixed(2)}</h3>

              <input
                type="text"
                placeholder="Enter delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                disabled={loading}
              />

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition"
                disabled={loading}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Order;
