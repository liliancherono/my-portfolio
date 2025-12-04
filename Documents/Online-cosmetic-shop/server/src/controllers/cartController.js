const products = require('../models/Product');

let cart = [];

const getCart = (req, res) => {
  res.json(cart);
};

const addToCart = (req, res) => {
  const { product_id, quantity = 1 } = req.body;
  const product = products.find(p => p.id === product_id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const existingItem = cart.find(item => item.id === product_id);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  res.json(cart);
};

const removeFromCart = (req, res) => {
  const productId = parseInt(req.params.product_id);
  cart = cart.filter(item => item.id !== productId);
  res.json(cart);
};

const updateCartQuantity = (req, res) => {
  const productId = parseInt(req.params.product_id);
  const { quantity } = req.body;
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = quantity;
    res.json(cart);
  } else {
    res.status(404).json({ error: "Item not found in cart" });
  }
};

const checkout = (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cart.length = 0; // Clear cart
  res.json({ message: "Checkout successful", total });
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  checkout
};