const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user_controller');

router.get('/:uid', UserController.generateUserTokenByUId);
router.delete('/:uid', UserController.clearUserTokenByUId);

module.exports = router;
