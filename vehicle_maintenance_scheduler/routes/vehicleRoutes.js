const express = require('express');
const router = express.Router();

const { optimizeTasks } = require('../controllers/vehicleController');

router.get('/optimize', optimizeTasks);

module.exports = router;