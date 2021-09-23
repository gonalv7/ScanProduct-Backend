const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user_controller');

router.get('/:uid', UserController.getUser);
router.post('/', UserController.createUser);
// router.delete FALTA y agregar logica segun user api handler!!!

module.exports = router;
