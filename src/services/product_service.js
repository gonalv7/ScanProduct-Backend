const FileStorage = require('../file_storage_handler');
const Database = require('../../database/models').database1;

exports.createProduct = async (productData) => {
  const { barcode } = productData;

  try {
    let product = await getProductByBarcode(barcode);

    if (!product) {
      const { main_photo, second_photo, third_photo } = productData;

      const firstImageUpload = await FileStorage.uploadBase64Image(
        main_photo,
        `${barcode}_front`
      );
      productData.main_photo = firstImageUpload.secure_url;

      const secondImageUpload = await FileStorage.uploadBase64Image(
        second_photo,
        `${barcode}_ingr`
      );
      productData.second_photo = secondImageUpload.secure_url;

      const thirdImageUpload = await FileStorage.uploadBase64Image(
        third_photo,
        `${barcode}_table`
      );
      productData.third_photo = thirdImageUpload.secure_url;

      product = await Database.Product.create(productData);
    }

    return product;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

const getProductByBarcode = async (barcode) => {
  try {
    let product = await Database.Product.findOne({
      where: { barcode: barcode }
    });

    return product;
  } catch (error) {
    console.error(error.message);
    throw new Error(error);
  }
};

exports.getProductByBarcode = getProductByBarcode;
