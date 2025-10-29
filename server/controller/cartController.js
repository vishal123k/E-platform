const Cart = require('../models/cartModel');

exports.addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;
  try {
    const existing = await Cart.findOne({ userId, productId });
    if (existing) {
      existing.quantity += quantity;
      await existing.save();
      return res.json(existing);
    }
    const newItem = await Cart.create({ userId, productId, quantity });
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCart = async (req, res) => {
  const { userId } = req.query;
  try {
    const cart = await Cart.find({ userId }).populate('productId');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
