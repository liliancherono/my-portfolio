const express = require('express');
const { getProducts, getProduct } = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:product_id', getProduct);

module.exports = router;