const express = require('express');
const router = express.Router();
const tempController = require('../controllers/tempController');

// MAIN temperature endpoint
router.get('/', tempController.getCurrentTemperature);

// OPTIONAL: get via /current
router.get('/current', tempController.getCurrentTemperature);

// temperature history
router.get('/history', tempController.getTemperatureHistory);

module.exports = router;
