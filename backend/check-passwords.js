const db = require('./db');

db.query('SELECT id, email, password FROM users LIMIT 5', (err, results) => {
  if (err) {
    console.error('Database error:', err);
  } else {
    console.log('User passwords:');
    results.forEach(user => {
      console.log(`ID: ${user.id}, Email: ${user.email}, Password: ${user.password ? 'SET' : 'NOT SET'}`);
    });
  }
  db.end();
});
