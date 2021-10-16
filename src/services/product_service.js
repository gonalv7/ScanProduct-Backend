const Product = require('../../database/models').product;
const FileStorage = require('../file_storage_handler');

exports.createProduct = async (productData) => {
  const { barcode } = productData;
  try {
    let product = await getProductByBarcode(barcode);

    if (!product) {
      const { main_photo, second_photo, third_photo } = productData;

      const createProduct = Product.create(productData);
      const firstImageUpload = FileStorage.uploadBase64Image(
        main_photo,
        `${barcode}_front`
      );
      const secondImageUpload = FileStorage.uploadBase64Image(
        second_photo,
        `${barcode}_ingr`
      );
      const thirdImageUpload = FileStorage.uploadBase64Image(
        third_photo,
        `${barcode}_table`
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
