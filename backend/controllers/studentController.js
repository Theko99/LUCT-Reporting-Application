const RatingModel = require('../models/ratingModel');

exports.getMonitoring = (req, res) => {
  res.json({
    success: true,
    data: {
      attendance: 92,
      courses: ['Web Development', 'Database Systems'],
      upcomingClasses: 3
    }
  });
};

// Submit a rating for a lecturer/course
exports.submitRating = async (req, res) => {
  try {
    const studentId = req.user?.id;
    const { lecturerId, courseId, rating, comment } = req.body;

    if (!studentId || !lecturerId || !courseId || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Check if student already rated this combination
    const alreadyRated = await RatingModel.hasStudentRated(studentId, lecturerId, courseId);
    if (alreadyRated) {
      return res.status(400).json({
        success: false,
        message: 'You have already rated this lecturer for this course'
      });
    }

    // Submit the rating
    const ratingId = await RatingModel.submitRating(studentId, lecturerId, courseId, rating, comment || '');

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      ratingId
    });
  } catch (error) {
    console.error('Error submitting rating:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get courses and lecturers for rating (student can choose what to rate)
exports.getRatingOptions = async (req, res) => {
  try {
    const studentId = req.user?.id;

    // For now, return mock data - in real app, this would query student's enrolled courses
    const options = {
      courses: [
        { id: 1, course_code: 'CS101', course_name: 'Introduction to Programming' },
        { id: 2, course_code: 'WEB201', course_name: 'Web Development' },
        { id: 3, course_code: 'DB301', course_name: 'Database Systems' }
      ],
      lecturers: [
        { id: 1, name: 'Dr. John Smith' },
        { id: 2, name: 'Prof. Jane Doe' },
        { id: 3, name: 'Dr. Bob Johnson' }
      ]
    };

    res.json({
      success: true,
      data: options
    });
  } catch (error) {
    console.error('Error fetching rating options:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
