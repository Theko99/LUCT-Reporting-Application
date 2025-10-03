const express = require('express');
const cors = require('cors');
const app = express();

const { initializeDatabase, getConnection } = require('./db');

app.use(cors());
app.use(express.json());

// Initialize DB first, then mount routes
initializeDatabase()
  .then(() => {
    console.log('✅ Database initialized');

    // Import routes after DB is ready
    const authRoutes = require('./routes/authRoutes');
    const studentRoutes = require('./routes/studentRoutes');
    const lecturerRoutes = require('./routes/lecturerRoutes');
    const prlRoutes = require('./routes/prlRoutes');
    const plRoutes = require('./routes/plRoutes');

    // Mount routes
    app.use('/api/auth', authRoutes);
    app.use('/api/student', studentRoutes);
    app.use('/api/lecturer', lecturerRoutes);
    app.use('/api/prl', prlRoutes);
    app.use('/api/pl', plRoutes);

    // Health check route
    app.get('/api/health', (req, res) => {
      res.json({
        status: 'OK',
        message: 'LUCT Reporting System is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        database: 'Connected'
      });
    });

    // Demo reports route
    app.get('/api/demo/reports', (req, res) => {
      res.json([
        {
          id: 1,
          faculty_name: "Faculty of Information Technology",
          class_name: "CS-3A",
          week_of_reporting: 12,
          date_of_lecture: "2024-10-01",
          course_name: "Web Development",
          course_code: "CS301",
          lecturer_name: "Dr. John Smith",
          actual_students_present: 35,
          total_registered_students: 45,
          venue: "Lecture Hall A",
          scheduled_time: "14:00",
          topic_taught: "React Components and Props",
          learning_outcomes: "Students can create functional components and pass props",
          recommendations: "More practical examples needed",
          created_at: "2024-10-01T10:00:00Z"
        }
      ]);
    });

    // Search reports
    app.get('/api/reports/search', (req, res) => {
      const { q } = req.query;
      const results = [
        {
          id: 1,
          course_code: 'CS301',
          course_name: 'Web Development',
          lecturer_name: 'Dr. John Smith',
          class_name: 'CS-3A',
          date: '2024-10-01',
          topic: 'React Components',
          students_present: 35,
          total_students: 45
        }
      ].filter(report => !q || report.course_name.toLowerCase().includes(q.toLowerCase()));
      res.json({ success: true, results });
    });

    // Profile test route
    app.get('/api/profile', (req, res) => {
      res.json({
        success: true,
        user: {
          id: 1,
          name: 'Dr. John Smith',
          role: 'lecturer',
          email: 'lecturer@luct.ac.za',
          faculty: 'Faculty of Information Technology'
        }
      });
    });

    // Simple test route
    app.get('/api/test', (req, res) => {
      res.json({
        message: '✅ Server is working!',
        timestamp: new Date().toISOString(),
        database: 'Connected'
      });
    });

    // Start server after everything is ready
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log('='.repeat(70));
      console.log('🚀 LUCT Reporting Server Started Successfully!');
      console.log(`📍 Port: ${PORT}`);
      console.log(`🗄️  Database: Connected ✅`);
      console.log('');
      console.log('🔐 Test Logins:');
      console.log('   📧 Email: lecturer.tema@luct.ac.ls');
      console.log('   📧 Email: student.john@luct.ac.ls');
      console.log('   📧 Email: prl.web@luct.ac.ls');
      console.log('   📧 Email: pl.ict@luct.ac.ls');
      console.log('   🔑 Password for all: ANY PASSWORD (bypassed for testing)');
      console.log('');
      console.log('📝 Registration: POST /api/auth/register');
      console.log('❤️  Health Check: GET /api/health');
      console.log('='.repeat(70));
    });
  })
  .catch(err => {
    console.error('❌ Database initialization failed:', err.message);
    console.log('🔄 Server not started due to database connection failure');
    process.exit(1);
  });
