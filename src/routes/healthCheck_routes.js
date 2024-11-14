const express = require('express');
const router = express.Router();
const HealthCheckController = require('../controllers/healthCheck_controller');

router.get('/', HealthCheckController.healthCheck);

module.exports = router;
