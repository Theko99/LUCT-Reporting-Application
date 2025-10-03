const db = require('../db');

const RatingModel = {
  // Submit a rating (students rate lecturers/courses)
  submitRating: async (studentId, lecturerId, courseId, rating, comment) => {
    const query = `
      INSERT INTO ratings (student_id, lecturer_id, course_id, rating, comment, created_at)
      VALUES (?, ?, ?, ?, ?, NOW())
    `;
    const [result] = await db.execute(query, [studentId, lecturerId, courseId, rating, comment]);
    return result.insertId;
  },

  // Get ratings for a specific lecturer
  getRatingsByLecturer: async (lecturerId) => {
    const query = `
      SELECT r.*, u.name as student_name, c.course_code, c.course_name
      FROM ratings r
      JOIN users u ON r.student_id = u.id
      JOIN courses c ON r.course_id = c.id
      WHERE r.lecturer_id = ?
      ORDER BY r.created_at DESC
    `;
    const [rows] = await db.execute(query, [lecturerId]);
    return rows;
  },

  // Get average rating for a lecturer
  getAverageRatingByLecturer: async (lecturerId) => {
    const query = `
      SELECT AVG(rating) as average_rating, COUNT(*) as total_ratings
      FROM ratings
      WHERE lecturer_id = ?
    `;
    const [rows] = await db.execute(query, [lecturerId]);
    return rows[0];
  },

  // Get ratings for a specific course
  getRatingsByCourse: async (courseId) => {
    const query = `
      SELECT r.*, u.name as student_name, l.name as lecturer_name
      FROM ratings r
      JOIN users u ON r.student_id = u.id
      JOIN users l ON r.lecturer_id = l.id
      WHERE r.course_id = ?
      ORDER BY r.created_at DESC
    `;
    const [rows] = await db.execute(query, [courseId]);
    return rows;
  },

  // Get all ratings (for admin/PRL)
  getAllRatings: async () => {
    const query = `
      SELECT r.*, u.name as student_name, l.name as lecturer_name, c.course_code, c.course_name
      FROM ratings r
      JOIN users u ON r.student_id = u.id
      JOIN users l ON r.lecturer_id = l.id
      JOIN courses c ON r.course_id = c.id
      ORDER BY r.created_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
  },

  // Check if student already rated this course/lecturer combination
  hasStudentRated: async (studentId, lecturerId, courseId) => {
    const query = `
      SELECT COUNT(*) as count FROM ratings
      WHERE student_id = ? AND lecturer_id = ? AND course_id = ?
    `;
    const [rows] = await db.execute(query, [studentId, lecturerId, courseId]);
    return rows[0].count > 0;
  }
};

module.exports = RatingModel;
