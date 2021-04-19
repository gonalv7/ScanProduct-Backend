initialize = (utils, fileStorage) => {

  const getProductByBarcode = (request, response) => {
    var query = 'SELECT p.id, p.name, p.main_photo '
      + 'FROM public.product p '
      + `WHERE p.barcode= '${request.params.barcode}'::text`;

    utils.executeVerb(query, response);
  };

  const postProduct = (request, response) => {
    let body = request.body;
    console.log(JSON.stringify(body.barcode));
    
    let getProductQuery = 'SELECT p.id '
      + 'FROM public.product p '
      + `WHERE p.barcode= '${request.body.barcode}'::text`;
    
    let productId = 0;
    utils.executeVerbWithoutResponse(getProductQuery).then((value) => productId = value);
    
    if (productId > 0) {
      console.log('El producto a ingresar ya existe');
      response.status(400).send({ error: 'Bad request' });
      
    } else { 
      let getInsertedId = (objList) => {
        return objList[0];
      }
      let firstImageName = body.barcode+"_front";
      let secondImageName = body.barcode+"_ingr";
      let thirdImageName = body.barcode+"_table";
      let firstImageUpload = fileStorage.uploadBase64Image(body.main_photo,firstImageName);
      let secondImageUpload = fileStorage.uploadBase64Image(body.second_photo,secondImageName);
      let thirdImageUpload = fileStorage.uploadBase64Image(body.third_photo,thirdImageName);

      Promise.all([firstImageUpload, secondImageUpload, thirdImageUpload])
        .then(values => { 
          var query = 'INSERT INTO public.product (name, main_photo, second_photo, third_photo, barcode) '
          + `VALUES ('${body.name}', '${values[0].url}', '${values[1].url}', '${values[2].url}', '${body.barcode}') RETURNING id, main_photo`;
          utils.executeVerb(query, response, getInsertedId);
        })
        .catch(error => { 
          console.log(error);
          response.status(400).send({ error: 'Bad request' });
        })
    }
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