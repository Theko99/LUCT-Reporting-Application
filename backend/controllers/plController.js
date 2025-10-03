exports.getPLCourses = (req, res) => {
  res.json({
    success: true,
    courses: [
      { id: 1, course: "Web Dev", assignedTo: "Lecturer X" },
      { id: 2, course: "Database 1", assignedTo: "Lecturer Y" }
    ]
  });
};

exports.getPLReports = (req, res) => {
  res.json({
    success: true,
    reports: [
      { id: 1, course: "Web Dev", feedback: "Excellent", rating: 5 },
      { id: 2, course: "Database 1", feedback: "Average", rating: 3 }
    ]
  });
};