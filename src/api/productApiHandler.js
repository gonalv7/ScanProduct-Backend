initialize = (utils, fileStorage) => {

  const getProductByBarcode = (request, response) => {
    var query = 'SELECT p.id, p.name, p.main_photo '
      + 'FROM public.product p '
      + `WHERE p.id= ${request.params.barcode}`;

    utils.executeVerb(query, response);
  };

  const postProduct = (request, response) => {
    let body = request.body;

    var query = 'INSERT INTO public.product (name, main_photo, second_photo, third_photo, barcode) '
    + `VALUES ('${body.name}', '${body.main_photo}', '${body.second_photo}', '${body.third_photo}', '${body.barcode}', RETURNING id`;

    let getInsertedId = (objList) => {
      return objList[0];
    }

    let firstImageUpload = fileStorage.uploadBase64Image(body.main_photo);
    let secondImageUpload = fileStorage.uploadBase64Image(body.second_photo);
    let thirdImageUpload = fileStorage.uploadBase64Image(body.third_photo);

    Promise.all([firstImageUpload, secondImageUpload, thirdImageUpload])
      .then(values => { 
        console.log(values);
        utils.executeVerb(query, response, getInsertedId);
      })
      .catch(error => { 
        console.log(error);
        response.status(400).send({ error: 'Bad request' });
      })
  };

  return productApi = {
    getProductByBarcode: {
      route: "/api/products/:barcode",
      action: getProductByBarcode
    },
    post: {
      route: "/api/products",
      action: postProduct
    }
  }
};

module.exports.initialize = initialize;