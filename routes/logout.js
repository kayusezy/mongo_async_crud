const express = require('express');
const router = express.Router();
const refreshlogoutController = require('../controllers/logoutcontroller');

router.get('/', refreshlogoutController.handleRefreshlogout);

module.exports = router;