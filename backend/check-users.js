const { getConnection } = require('./db');

async function checkUsers() {
  try {
    const db = await getConnection();
    const [results] = await db.execute('SELECT id, email, role, name FROM users');
    console.log('Users in database:');
    console.log(results);
  } catch (error) {
    console.error('Database error:', error);
  }
}

checkUsers();
