const { initializeDatabase, getConnection } = require('./db');
const bcrypt = require('bcryptjs');

const demoUsers = [
  { email: 'lecturer.tema@luct.ac.ls', password: 'password', role: 'lecturer', name: 'Tema Lecturer' },
  { email: 'student.john@luct.ac.ls', password: 'password', role: 'student', name: 'John Student' },
  { email: 'prl.web@luct.ac.ls', password: 'password', role: 'principal_lecturer', name: 'Web PRL' },
  { email: 'pl.ict@luct.ac.ls', password: 'password', role: 'program_leader', name: 'ICT Program Leader' }
];

async function seedUsers() {
  console.log('🌱 Seeding demo users...');

  try {
    await initializeDatabase();
    const db = await getConnection();

    for (const user of demoUsers) {
      try {
        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(user.password, saltRounds);

        // Insert user
        const [result] = await db.execute(
          'INSERT INTO users (email, password, role, name, faculty) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE email=email',
          [user.email, hashedPassword, user.role, user.name, 'Faculty of ICT']
        );
        console.log(`✅ Seeded user: ${user.email} (${user.role})`);
      } catch (error) {
        console.error(`❌ Error seeding user ${user.email}:`, error.message);
      }
    }

    console.log('🎉 Seeding complete!');
  } catch (error) {
    console.error('💥 Database connection error:', error.message);
  }
}

seedUsers();
