const http = require('http');
const database1 = require('../database/models/index').database1;
const express = require('express');
let app = express();
const bodyParser = require('body-parser');
const cors = require('cors');

const Config = require('./config');
const SecurityHandler = require('./security_handler');
const LogHandler = require('./log_handler');
const FirebaseHandler = require('./firebase_handler');
const FileStorageHandler = require('./file_storage_handler');
const UserRoutes = require('./routes/user_routes');
const ProductRoutes = require('./routes/product_routes');
const EstablishmentRoutes = require('./routes/establishment_routes');
const ValorationRoutes = require('./routes/valoration_routes');
const HealthCheckRoutes = require('./routes/healthCheck_routes');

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
app.use('/api/users', UserRoutes);
app.use(
  '/api/products',
  LogHandler.logAction,
  SecurityHandler.checkIfAuthenticated,
  ProductRoutes
);
app.use(
  '/api/establishments',
  LogHandler.logAction,
  SecurityHandler.checkIfAuthenticated,
  EstablishmentRoutes
);
app.use(
  '/api/valorations',
  LogHandler.logAction,
  SecurityHandler.checkIfAuthenticated,
  ValorationRoutes
);
app.use('/api/healthCheck', HealthCheckRoutes);

FirebaseHandler.initialize();
FileStorageHandler.initialize();

const initialize = async () => {
  try {
    await database1.authenticate();
    console.log('Database connection has been established successfully.');

    http.createServer(app).listen(Config.port, () => {
      console.log(`Server running on port ${Config.port}`);
    });
  } catch (error) {
    console.error('Initialization error:', error);
  }
};

initialize();
