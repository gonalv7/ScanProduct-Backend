const FileStorage = require('../file_storage_handler');
const DatabaseRoutingService = require('../services/database_routing_service');
const Database = require('../../database/models').database1;
const Database2 = require('../../database/models').database2;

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

      const isFirstDatabaseAvailable =
        await DatabaseRoutingService.isFirstDatabaseAvailable();

      if (isFirstDatabaseAvailable) {
        product = await Database.Product.create(productData);
      } else {
        product = await Database2.Product.create(productData);
      }
    }

    return product;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};

const getProductByBarcode = async (barcode) => {
  try {
    let product = await Database.Product.findOne({
      where: { barcode: barcode }
    });

    if (!product) {
      product = await Database2.Product.findOne({
        where: { barcode: barcode }
      });
    }

    return product;
  } catch (error) {
    console.log(error.message);
    throw new Error(error);
  }
};

exports.getProductByBarcode = getProductByBarcode;
