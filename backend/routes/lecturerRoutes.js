const express = require('express');
const router = express.Router();
const {
  getMonitoring,
  submitReport,
  getReports,
  getReportById,
  getClasses,
  getRatings
} = require('../controllers/lecturerController');

router.get('/monitoring', getMonitoring);
router.post('/reports', submitReport);

// ADD THESE NEW ROUTES:
router.get('/reports', getReports);
router.get('/reports/:id', getReportById);
router.get('/classes', getClasses);
router.get('/ratings', getRatings);

module.exports = router;
