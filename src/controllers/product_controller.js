const ProductService = require('../services/product_service');

exports.createProduct = async (req, res) => {
  const newProduct = req.body;

  try {
    const product = await ProductService.createProduct(
      newProduct
    );

    return res.status(201).json({ product });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};

exports.getProductByBarcode = async (req, res) => {
  const { barcode } = req.params;
  
  try {
    const product = await ProductService.getProductByBarcode(
      barcode
    );

    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

