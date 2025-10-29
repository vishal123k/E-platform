import React from "react";
import { Link } from "react-router-dom";

const Ordered = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-black text-yellow-400">
    <h1 className="text-4xl font-bold mb-4">🎉 Order Confirmed!</h1>
    <p className="text-lg mb-6 text-center">
      Thank you for your purchase. Your order has been successfully placed.
    </p>
    <Link
      to="/"
      className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300"
    >
      Back to Home
    </Link>
  </div>
);

export default Ordered;
