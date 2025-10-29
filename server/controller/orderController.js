const Order = require("../models/orderModel");

// ✅ Create Order
const createOrder = async (req, res) => {
  try {
    const { userId, products, address, totalAmount, gst } = req.body;

    if (!userId || !products || !address || !totalAmount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newOrder = new Order({
      userId,
      products,
      address,
      totalAmount,
      gst,
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("Order Creation Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get All Orders (Admin or Testing)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "fname lname email");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// ✅ GST by Country (For frontend fetch)
const getTaxByCountry = async (req, res) => {
  try {
    const { country } = req.params;

    // Example: hardcoded tax values (you can later fetch from DB)
    const taxRates = {
      India: 0.08,
      USA: 0.07,
      UK: 0.1,
      Canada: 0.05,
    };

    const tax = taxRates[country] || 0.08;
    res.json({ country, tax });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tax" });
  }
};

module.exports = { createOrder, getAllOrders, getTaxByCountry };
