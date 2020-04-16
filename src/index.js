const config = require("./config");
const securityHandler = require("./securityHandler");
const databaseHandler = require("./databaseHandler");
const apiHandler = require("./api");
const apiUtils = require("./api/apiUtils");
const userApiHandler = require("./api/userApiHandler");
const productApiHandler = require("./api/productApiHandler");
const establishmentApiHandler = require("./api/establishmentApiHandler");
const valorationApiHandler = require("./api/valorationApiHandler");
// const fileStorageHandler = require("./fileStorageHandler");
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


let security = securityHandler.initialize(config.security);
let database = databaseHandler.initialize(config.db);
let utils = apiUtils.initialize(database);
// let fileStorage = fileStorageHandler.initialize(config.file_storage);
let userApi = userApiHandler.initialize(utils);
let productApi = productApiHandler.initialize(utils);
let establishmentApi = establishmentApiHandler.initialize(utils);
let valorationApi = valorationApiHandler.initialize(utils);
let api = apiHandler.initialize(security, userApi, productApi, establishmentApi, valorationApi);

http.createServer(api)
  .listen(config.port, () => {
    console.log(welcomeMsg);
  });
