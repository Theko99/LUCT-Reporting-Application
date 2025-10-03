const db = require('./db');
const bcrypt = require('bcryptjs');

db.query('SELECT id, email, password FROM users LIMIT 1', (err, results) => {
  if (err) {
    console.error('Database error:', err);
  } else {
    const user = results[0];
    console.log('User:', user.email);
    console.log('Password hash:', user.password);

    // Test if 'password' matches
    bcrypt.compare('password', user.password, (err, result) => {
      if (err) {
        console.error('Error comparing password:', err);
      } else {
        console.log('Does "password" match?', result);
      }
      db.end();
    });
  }
});
