const config = require("./config");
const firebaseHandler = require("./firebaseHandler");
const databaseHandler = require("./databaseHandler");
const apiHandler = require("./api");
const apiUtils = require("./api/apiUtils");
const userApiHandler = require("./api/userApiHandler");
const productApiHandler = require("./api/productApiHandler");
const establishmentApiHandler = require("./api/establishmentApiHandler");
const valorationApiHandler = require("./api/valorationApiHandler");
const fileStorageHandler = require("./fileStorageHandler");
const http = require('http');

const welcomeMsg = "\n" +
  "\n* * * * * * * * * * * * * * * * * * * * * * * * *" +
  "\n* * * * * * * * * * * * * * * * * * * * * * * * *" +
  "\n* *                                           * *" +
  "\n* *          -----------------------          * *" +
  "\n* *          --SERVER NOW RUNNING--           * *" +
  "\n* *          -----------------------          * *" +
  "\n* *                                           * *" +
  "\n* * * * * * * * * * * * * * * * * * * * * * * * *" +
  "\n* * * * * * * * * * * * * * * * * * * * * * * * *" +
  "\n\n"


let firebase = firebaseHandler.initialize(config.security);
let database = databaseHandler.initialize(config.db);
let utils = apiUtils.initialize(database);
let fileStorage = fileStorageHandler.initialize(config.file_storage);
let userApi = userApiHandler.initialize(utils, firebase);
let productApi = productApiHandler.initialize(utils, fileStorage);
let establishmentApi = establishmentApiHandler.initialize(utils);
let valorationApi = valorationApiHandler.initialize(utils);
let api = apiHandler.initialize(utils, userApi, productApi, establishmentApi, valorationApi);

http.createServer(api)
  .listen(config.port, () => {
    console.log(welcomeMsg);
  });
