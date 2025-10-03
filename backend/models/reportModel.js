const db = require('../db');

class ReportModel {
  static create(reportData) {
    const {
      faculty_name,
      class_name,
      course_name,
      course_code,
      lecturer_name,
      week_of_reporting,
      date_of_lecture,
      actual_students_present,
      total_registered_students,
      venue,
      scheduled_time,
      topic_taught,
      learning_outcomes,
      lecturer_recommendations,
      lecturer_id
    } = reportData;

    const sql = `
      INSERT INTO reports (
        faculty_name, class_name, course_name, course_code, lecturer_name,
        week_of_reporting, date_of_lecture, actual_students_present,
        total_registered_students, venue, scheduled_time, topic_taught,
        learning_outcomes, lecturer_recommendations, lecturer_id, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `;

    const values = [
      faculty_name, class_name, course_name, course_code, lecturer_name,
      week_of_reporting, date_of_lecture, actual_students_present,
      total_registered_students, venue, scheduled_time, topic_taught,
      learning_outcomes, lecturer_recommendations || null, lecturer_id || 1
    ];

    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, result) => {
        if (err) {
          console.error('Error creating report:', err);
          reject(err);
        } else {
          resolve({ id: result.insertId, ...reportData });
        }
      });
    });
  }

  static getAll(filters = {}) {
    let sql = 'SELECT * FROM reports WHERE 1=1';
    const values = [];

    if (filters.lecturer_id) {
      sql += ' AND lecturer_id = ?';
      values.push(filters.lecturer_id);
    }

    if (filters.search) {
      sql += ' AND (course_name LIKE ? OR course_code LIKE ? OR topic_taught LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      values.push(searchTerm, searchTerm, searchTerm);
    }

    sql += ' ORDER BY created_at DESC';

    if (filters.limit) {
      sql += ' LIMIT ?';
      values.push(filters.limit);
    }

    if (filters.offset) {
      sql += ' OFFSET ?';
      values.push(filters.offset);
    }

    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, results) => {
        if (err) {
          console.error('Error fetching reports:', err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }

  static getById(id) {
    const sql = 'SELECT * FROM reports WHERE id = ?';

    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, results) => {
        if (err) {
          console.error('Error fetching report:', err);
          reject(err);
        } else {
          resolve(results[0] || null);
        }
      });
    });
  }

  static getCount(filters = {}) {
    let sql = 'SELECT COUNT(*) as count FROM reports WHERE 1=1';
    const values = [];

    if (filters.lecturer_id) {
      sql += ' AND lecturer_id = ?';
      values.push(filters.lecturer_id);
    }

    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, results) => {
        if (err) {
          console.error('Error counting reports:', err);
          reject(err);
        } else {
          resolve(results[0].count);
        }
      });
    });
  }

  static getMonitoringStats(lecturerId = null) {
    let sql = `
      SELECT
        COUNT(*) as total_reports,
        AVG((actual_students_present / total_registered_students) * 100) as average_attendance,
        COUNT(CASE WHEN DATE(created_at) >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) THEN 1 END) as recent_reports_count
      FROM reports
      WHERE 1=1
    `;
    const values = [];

    if (lecturerId) {
      sql += ' AND lecturer_id = ?';
      values.push(lecturerId);
    }

    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, results) => {
        if (err) {
          console.error('Error fetching monitoring stats:', err);
          reject(err);
        } else {
          resolve(results[0]);
        }
      });
    });
  }

  static getRecentReports(limit = 5, lecturerId = null) {
    let sql = 'SELECT * FROM reports WHERE 1=1';
    const values = [];

    if (lecturerId) {
      sql += ' AND lecturer_id = ?';
      values.push(lecturerId);
    }

    sql += ' ORDER BY created_at DESC LIMIT ?';
    values.push(limit);

    return new Promise((resolve, reject) => {
      db.query(sql, values, (err, results) => {
        if (err) {
          console.error('Error fetching recent reports:', err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    });
  }
}

module.exports = ReportModel;
