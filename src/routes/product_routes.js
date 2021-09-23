const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product_controller');

router.post('/', ProductController.createProduct);
router.get('/:barcode', ProductController.getProductByBarcode);

module.exports = router;
