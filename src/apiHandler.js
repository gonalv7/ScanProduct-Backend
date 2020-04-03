const express = require("express");
let app = express();
const bodyParser = require("body-parser");
// const path = require("path");
var multer = require('multer');
var upload = multer({});

function initialize(security, patientApi, documentApi, noteApi) {

  app.use(bodyParser.json({ limit: '10mb', extended: true }));
  app.use(bodyParser.urlencoded({
    limit: '10mb',
    extended: true
  }));

  app.use(express.static("./public"));

  app.get(patientApi.get.route, security.checkJwt(), patientApi.get.action);
  app.get(patientApi.getById.route, security.checkJwt(), patientApi.getById.action);
  app.post(patientApi.post.route, security.checkJwt(), patientApi.post.action);
  app.put(patientApi.put.route, security.checkJwt(), patientApi.put.action);
  app.delete(patientApi.delete.route, security.checkJwt(), patientApi.delete.action);

  app.get(documentApi.get.route, security.checkJwt(), documentApi.get.action);
  app.post(documentApi.post.route, security.checkJwt(), upload.single('file'), documentApi.post.action);
  app.delete(documentApi.delete.route, security.checkJwt(), documentApi.delete.action);

  app.get(noteApi.get.route, security.checkJwt(), noteApi.get.action);
  app.post(noteApi.post.route, security.checkJwt(), noteApi.post.action);
  app.put(noteApi.put.route, security.checkJwt(), noteApi.put.action);

  // app.get('*', function (request, response) {
  //   // if (!security.isIncomingIpValid(request.ip)) {
  //   //   process.exit();
  //   // }
  //   response.sendFile(path.join(__dirname, '../public', 'index.html'));
  // });

  return app;
}

module.exports.initialize = initialize;
