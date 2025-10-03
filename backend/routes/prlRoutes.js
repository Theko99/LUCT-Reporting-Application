const express = require('express');
const router = express.Router();
const { getPRLCourses, getPRLReports } = require('../controllers/prlController');

router.get('/courses', getPRLCourses);
router.get('/reports', getPRLReports);

module.exports = router;