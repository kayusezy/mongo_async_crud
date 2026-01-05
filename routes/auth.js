const express = require('express');
const router = express.Router();
const athController = require('../controllers/authcontroller');

router.post('/', athController.handleAuth);

module.exports = router;