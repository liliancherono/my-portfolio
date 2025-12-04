const products = require('../models/Product');

const getProducts = (req, res) => {
  const category = req.query.category;
  let filteredProducts = products;
  if (category && category !== 'all') {
    filteredProducts = products.filter(p => p.category === category);
  }
  res.json(filteredProducts);
};

const getProduct = (req, res) => {
  const productId = parseInt(req.params.product_id);
  const product = products.find(p => p.id === productId);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
};

module.exports = {
  getProducts,
  getProduct
};