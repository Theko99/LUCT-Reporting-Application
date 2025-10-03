const { getConnection } = require('./db');

async function checkPasswordHashes() {
  try {
    const db = await getConnection();
    const [results] = await db.execute('SELECT id, email, password, role, name FROM users');
    console.log('Users with password hashes:');
    results.forEach(user => {
      console.log(`ID: ${user.id}, Email: ${user.email}, Role: ${user.role}, Password Hash: ${user.password.substring(0, 20)}...`);
    });
  } catch (error) {
    console.error('Database error:', error);
  }
}

checkPasswordHashes();
