import React, { useState } from "react";

const ProductCard = ({ product, addToCart }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* 🟡 Product Card */}
      <div
        className="border border-yellow-400 bg-black text-yellow-400 p-3 rounded-lg shadow hover:shadow-yellow-500/30 
        transition transform hover:scale-[1.03] cursor-pointer"
      >
        <img
          src={product.image || "/placeholder.jpg"}
          alt={product.name}
          className="w-full h-52 rounded-lg border border-yellow-300 object-contain bg-white p-2"
        />

        <h3 className="text-lg font-semibold mt-2 truncate">{product.name}</h3>
        <p className="text-yellow-300 mb-2 font-medium">
          ₹{product.price || "N/A"}
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="bg-yellow-400 text-black px-3 py-1.5 rounded font-bold 
          hover:bg-yellow-500 transition w-full mt-1"
        >
          View Details
        </button>
      </div>

      {/* 🟡 Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div
            className="relative bg-black border-2 border-yellow-400 rounded-2xl p-6 
            w-[90%] max-w-lg text-yellow-400 shadow-2xl animate-fadeIn"
          >
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-yellow-400 hover:text-yellow-500 text-2xl"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>

            {/* Product Image */}
            <img
              src={product.image || "/placeholder.jpg"}
              alt={product.name}
              className="w-full max-h-80 object-contain rounded-xl mb-4 border border-yellow-300 bg-white p-3"
            />


            {/* Product Details */}
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p className="text-yellow-300 text-lg mt-1 mb-3 font-semibold">
              ₹{product.price || "N/A"}
            </p>
            <p className="text-yellow-200 text-sm mb-5 leading-relaxed">
              {product.description || "No description available."}
            </p>

            {/* Add to Cart Button */}
            <button
              onClick={() => {
                addToCart(product);
                setShowModal(false);
              }}
              className="w-full bg-yellow-400 text-black font-bold py-2.5 rounded-lg text-lg hover:bg-yellow-500 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
