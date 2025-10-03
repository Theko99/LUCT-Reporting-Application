// Class model for DB operations
const db = require('../db');

class ClassModel {
  static async getClassesByLecturerId(lecturerId) {
    // For now, return sample classes. In production, this should query the database
    // TODO: Implement proper database query when classes table is available

    const sampleClasses = [
      {
        id: 1,
        name: 'CS-3A',
        course_name: 'Web Application Development',
        course_code: 'DIWA2110',
        total_students: 45
      },
      {
        id: 2,
        name: 'CS-2B',
        course_name: 'Database Systems',
        course_code: 'DITS2110',
        total_students: 48
      },
      {
        id: 3,
        name: 'IT-1A',
        course_name: 'Information Technology Fundamentals',
        course_code: 'DITF1110',
        total_students: 52
      },
      {
        id: 4,
        name: 'SE-4A',
        course_name: 'Software Engineering',
        course_code: 'DISE3110',
        total_students: 40
      }
    ];

    return sampleClasses;
  }

  // Future methods for when database is properly set up
  static async getAll() {
    // TODO: Implement database query
  }

  static async getById(id) {
    // TODO: Implement database query
  }

  static async create(classData) {
    // TODO: Implement database insert
  }
}

module.exports = ClassModel;
