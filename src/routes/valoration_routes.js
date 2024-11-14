const express = require('express');
const router = express.Router();
const ValorationController = require('../controllers/valoration_controller');

router.post('/', ValorationController.createValoration);

module.exports = router;
