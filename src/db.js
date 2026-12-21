require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_db',
  waitForConnections: true,
  connectionLimit: 10,
});

// Verify database connectivity on startup
async function checkConnection() {
  const conn = await pool.getConnection();
  await conn.ping();
  conn.release();
  console.log('MySQL connected successfully');
}

module.exports = { pool, checkConnection };
