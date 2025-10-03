const ReportModel = require('../models/reportModel');
const ClassModel = require('../models/classModel');
const RatingModel = require('../models/ratingModel');

exports.getMonitoring = async (req, res) => {
  try {
    const lecturerId = req.user?.id; // Get from authenticated user

    const stats = await ReportModel.getMonitoringStats(lecturerId);
    const recentReports = await ReportModel.getRecentReports(5, lecturerId);

    const monitoringData = {
      total_reports: stats.total_reports,
      average_attendance: Math.round(stats.average_attendance || 0),
      recent_reports: recentReports,
      classes: ['CS-3A', 'CS-2B', 'IT-1A'] // This could also come from ClassModel
    };

    res.json({
      success: true,
      data: monitoringData
    });
  } catch (error) {
    console.error('Error fetching monitoring data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.submitReport = async (req, res) => {
  try {
    const report = req.body;

    const requiredFields = [
      'faculty_name', 'class_name', 'course_name', 'course_code',
      'lecturer_name', 'actual_students_present', 'total_registered_students',
      'venue', 'scheduled_time', 'topic_taught', 'learning_outcomes'
    ];

    const missingFields = requiredFields.filter(field => !report[field]);
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    const newReport = await ReportModel.create({
      ...report,
      lecturer_id: req.user?.id || 1 // Use authenticated user ID or default to 1
    });

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully!',
      reportId: newReport.id,
      report: newReport
    });
  } catch (error) {
    console.error('Report submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.getReports = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const lecturerId = req.user?.id; // Get from authenticated user

    const offset = (page - 1) * limit;

    const filters = {
      lecturer_id: lecturerId,
      search: search,
      limit: parseInt(limit),
      offset: offset
    };

    const reports = await ReportModel.getAll(filters);
    const total = await ReportModel.getCount({ lecturer_id: lecturerId, search });

    res.json({
      success: true,
      reports: reports,
      total: total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      search: search || ''
    });
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await ReportModel.getById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      report
    });
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.getClasses = async (req, res) => {
  try {
    // Fetch classes from ClassModel or database for the authenticated lecturer
    const lecturerId = req.user?.id;
    const classes = await ClassModel.getClassesByLecturerId(lecturerId);

    // Map classes to expected format
    const formattedClasses = classes.map(cls => ({
      id: cls.id,
      class_name: cls.name,
      course_name: cls.course_name,
      course_code: cls.course_code,
      total_registered_students: cls.total_students
    }));

    res.json({
      success: true,
      classes: formattedClasses
    });
  } catch (error) {
    console.error('Error fetching classes:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.getRatings = async (req, res) => {
  try {
    // TODO: Implement ratings fetching logic
    // For now, return empty array
    res.json({
      success: true,
      ratings: []
    });
  } catch (error) {
    console.error('Error fetching ratings:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
