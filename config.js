const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'IAMALPA2501.',
  database: 'db_iotapp',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+07:00'
});

const JWT_SECRET = 'your_jwt_secret_here';


module.exports = { pool, JWT_SECRET };
