const express = require("express");
let app = express();
const bodyParser = require("body-parser");
var multer = require('multer');
var upload = multer({});

initialize = (utils, userApi, productApi, establishmentApi, valorationApi) => {

  

  app.use(bodyParser.json({ limit: '10mb', extended: true }));
  app.use(bodyParser.urlencoded({
    limit: '10mb',
    extended: true
  }));

  app.use(express.static("./public"));

  app.get(userApi.getUserToken.route, userApi.getUserToken.action);
  app.delete(userApi.deleteUserToken.route, utils.checkIfAuthenticated, userApi.deleteUserToken.action);

  app.get(productApi.getProductByBarcode.route, utils.checkIfAuthenticated, productApi.getProductByBarcode.action);
  app.post(productApi.post.route, utils.checkIfAuthenticated, productApi.post.action);

  app.post(establishmentApi.post.route, utils.checkIfAuthenticated, establishmentApi.post.action);

  app.post(valorationApi.post.route, utils.checkIfAuthenticated, valorationApi.post.action);

  return app;
}

module.exports.initialize = initialize;
