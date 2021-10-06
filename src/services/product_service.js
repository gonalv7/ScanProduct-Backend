const Product = require('../../database/models').product;
const FileStorage = require('../file_storage_handler');

exports.createProduct = async (productData) => {
  try {
    let product = await getProductByBarcode(productData.barcode);

    if (!product) {
      const createProduct = Product.create(productData);
      const firstImageUpload = FileStorage.uploadBase64Image(
        productData.main_photo,
        body.barcode + '_front'
      );
      const secondImageUpload = FileStorage.uploadBase64Image(
        productData.second_photo,
        body.barcode + '_ingr'
      );
      const thirdImageUpload = FileStorage.uploadBase64Image(
        productData.third_photo,
        body.barcode + '_table'
      );

      const result = await Promise.all([
        createProduct,
        firstImageUpload,
        secondImageUpload,
        thirdImageUpload
      ]);
      product = result[0];
    }

    return product;
  } catch (error) {
    throw new Error(error);
  }
};

const getProductByBarcode = async (barcode) => {
  try {
    const product = await Product.findOne({ where: { barcode: barcode } });

    return product;
  } catch (error) {
    throw new Error(error);
  }
};

exports.getProductByBarcode = getProductByBarcode;
