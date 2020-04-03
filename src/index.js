const config = require("./config");
const securityHandler = require("./securityHandler");
const databaseHandler = require("./databaseHandler");
const apiHandler = require("./apiHandler");
const apiUtils = require("./apiUtils");
const patientApiHandler = require("./patientApiHandler");
const documentApiHandler = require("./documentApiHandler");
const noteApiHandler = require("./noteApiHandler");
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


let security = securityHandler.initialize(config.security);
let database = databaseHandler.initialize(config.db);
let utils = apiUtils.initialize(security, database);
let fileStorage = fileStorageHandler.initialize(config.file_storage);
let patientApi = patientApiHandler.initialize(security, utils);
let documentApi = documentApiHandler.initialize(security, utils, fileStorage);
let noteApi = noteApiHandler.initialize(security, utils);
let api = apiHandler.initialize(security, patientApi, documentApi, noteApi);

http.createServer(api)
  .listen(config.port, () => {
    console.log(welcomeMsg);
  });
