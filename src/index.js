const http = require('http');
const sequelize = require('../database/models/index').sequelize;
const express = require('express');
let app = express();
const bodyParser = require('body-parser');
const cors = require('cors');

const Config = require('./config');
const SecurityHandler = require('./security_handler');
const FirebaseHandler = require('./firebase_handler');
const FileStorageHandler = require('./file_storage_handler');
const UserRoutes = require('./routes/user_routes');
const ProductRoutes = require('./routes/product_routes');
const EstablishmentRoutes = require('./routes/establishment_routes');
const ValorationRoutes = require('./routes/valoration_routes');

const welcomeMsg =
  '\n' +
  '\n* * * * * * * * * * * * * * * * * * * * * * * * *' +
  '\n* * * * * * * * * * * * * * * * * * * * * * * * *' +
  '\n* *                                           * *' +
  '\n* *          -----------------------          * *' +
  '\n* *          --SERVER NOW RUNNING--           * *' +
  '\n* *          -----------------------          * *' +
  '\n* *                                           * *' +
  '\n* * * * * * * * * * * * * * * * * * * * * * * * *' +
  '\n* * * * * * * * * * * * * * * * * * * * * * * * *' +
  '\n\n';

const corsOptions = {
  methods: 'GET,PUT,POST,DELETE,OPTIONS',
  origin: '*',
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

app.use(bodyParser.json({ limit: '10mb', extended: true }));
app.use(
  bodyParser.urlencoded({
    limit: '10mb',
    extended: true
  })
);

app.use(express.static('./public'));
app.use('/api/users', /*SecurityHandler.checkIfAuthenticated*/ UserRoutes);
app.use('/api/products', SecurityHandler.checkIfAuthenticated, ProductRoutes);
app.use(
  '/api/establishments',
  SecurityHandler.checkIfAuthenticated,
  EstablishmentRoutes
);
app.use(
  '/api/valorations',
  SecurityHandler.checkIfAuthenticated,
  ValorationRoutes
);

FirebaseHandler.initialize();
FileStorageHandler.initialize();

sequelize
  .authenticate()
  .then(() => {
    console.log('Database connection has been established successfully.');
    http.createServer(app).listen(Config.port, () => {
      console.log(welcomeMsg);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
  });
