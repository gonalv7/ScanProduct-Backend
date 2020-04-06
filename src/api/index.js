const express = require("express");
let app = express();
const bodyParser = require("body-parser");
var multer = require('multer');
var upload = multer({});

function initialize(security, productApi, establishmentApi, valorationApi) {

  app.use(bodyParser.json({ limit: '10mb', extended: true }));
  app.use(bodyParser.urlencoded({
    limit: '10mb',
    extended: true
  }));

  app.use(express.static("./public"));

  app.get(productApi.getProductByBarcode.route, security.checkJwt(), productApi.getProductByBarcode.action);
  app.post(productApi.post.route, security.checkJwt(), productApi.post.action);

  app.post(establishmentApi.post.route, security.checkJwt(), establishmentApi.post.action);

  app.post(valorationApi.post.route, security.checkJwt(), valorationApi.post.action);

  return app;
}

module.exports.initialize = initialize;
