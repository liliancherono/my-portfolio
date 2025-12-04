const express = require('express');
const { getCart, addToCart, removeFromCart, updateCartQuantity, checkout } = require('../controllers/cartController');

const router = express.Router();

router.get('/', getCart);
router.post('/', addToCart);
router.delete('/:product_id', removeFromCart);
router.put('/:product_id', updateCartQuantity);
router.post('/checkout', checkout);

module.exports = router;