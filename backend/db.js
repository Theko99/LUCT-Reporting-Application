
const mysql = require('mysql2/promise');

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'luct_reporting'
};

let connection = null;

async function initializeDatabase() {
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected to MySQL database');
    return connection;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    throw error;
  }
}

async function getConnection() {
  if (!connection) {
    await initializeDatabase();
  }
  return connection;
}

module.exports = {
  initializeDatabase,
  getConnection
};
