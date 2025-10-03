const express = require('express');
const router = express.Router();
const { getMonitoring } = require('../controllers/studentController');

router.get('/monitoring', getMonitoring);

module.exports = router;
