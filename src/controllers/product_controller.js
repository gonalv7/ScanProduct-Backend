const ProductService = require('../services/product_service');

exports.createProduct = async (req, res) => {
  const newProduct = req.body;

  try {
    const product = await ProductService.createProduct(newProduct);

    return res.status(201).json({ product });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};

exports.getProductByBarcode = async (req, res) => {
  const { barcode } = req.params;
  let statusCode = 404;

  try {
    const product = await ProductService.getProductByBarcode(barcode);
    
    if (product) {
      statusCode = 200;
    }

    return res.status(statusCode).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
