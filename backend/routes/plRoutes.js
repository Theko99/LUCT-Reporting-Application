const express = require('express');
const router = express.Router();
const { getPLCourses, getPLReports } = require('../controllers/plController');

router.get('/courses', getPLCourses);
router.get('/reports', getPLReports);

module.exports = router;