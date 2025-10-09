
const mysql = require('mysql2/promise');

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'luct_reporting',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;

async function initializeDatabase() {
  try {
    pool = mysql.createPool(dbConfig);
    console.log('✅ Connected to MySQL database pool');
    return pool;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    throw error;
  }
}

async function getConnection() {
  if (!pool) {
    await initializeDatabase();
  }
  return pool;
}

module.exports = {
  initializeDatabase,
  getConnection
};
