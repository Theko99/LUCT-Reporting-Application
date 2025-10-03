exports.getPRLCourses = (req, res) => {
  res.json({
    success: true,
    courses: [
      {
        courseCode: 'IT101',
        courseName: 'Introduction to IT',
        lecturer: 'Dr. Smith',
        lectures: [
          { date: '2025-09-01', topic: 'History of IT', venue: 'Room 101' },
          { date: '2025-09-08', topic: 'IT Fundamentals', venue: 'Room 101' }
        ]
      }
    ]
  });
};

exports.getPRLReports = (req, res) => {
  res.json({
    success: true,
    reports: [
      { id: 1, course: "IT101", feedback: "Needs improvement", rating: 3 },
      { id: 2, course: "CS201", feedback: "Good session", rating: 4 }
    ]
  });
};