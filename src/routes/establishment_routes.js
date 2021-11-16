const express = require('express');
const router = express.Router();
const EstablishmentController = require('../controllers/establishment_controller');

router.post('/', EstablishmentController.createEstablishment);
router.get('/:name', EstablishmentController.getEstablishmentByName);

module.exports = router;
