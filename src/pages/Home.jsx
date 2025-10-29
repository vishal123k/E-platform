import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../compontents/ProductCard";

const categories = ["All", "Shirts", "Jeans", "Shoes", "Jackets", "T-Shirts"];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [priceRange, setPriceRange] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const filtered = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => {
      if (!priceRange) return true;
      const [min, max] = priceRange.split("-").map(Number);
      return p.price >= min && p.price <= max;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      return 0;
    });

  return (
    <div className="bg-black min-h-screen text-yellow-400 p-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-yellow-400 bg-black text-yellow-300 placeholder-yellow-600 p-2 rounded w-full md:w-1/3 focus:outline-none"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-yellow-400 bg-black text-yellow-300 p-2 rounded w-full md:w-1/4"
        >
          <option value="">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      <div className="overflow-x-auto scrollbar-hide mb-6">
        <div className="flex gap-3 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-5 py-2 rounded-full border border-yellow-400 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold whitespace-nowrap transition-all duration-200"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p className="text-center text-yellow-300 col-span-full">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
