import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_PORT:', process.env.DB_PORT || 3306);

// warn if the Express server port has been accidentally set to the same value
// as the database port, which commonly happens when PORT is confused with DB_PORT.
if (process.env.PORT && process.env.PORT === process.env.DB_PORT) {
  console.warn('⚠️  Notice: HTTP server PORT matches DB_PORT. This may be a mistaken ',
    'environment variable; Express will attempt to listen on the database port.');
}

const app = express();
app.use(cors());
app.use(express.json());

// parse DB_PORT, fall back to 3306, and warn if the value looks wrong
let dbPort = 3306;
if (process.env.DB_PORT) {
  const parsed = parseInt(process.env.DB_PORT, 10);
  if (!isNaN(parsed) && parsed > 0 && parsed < 65536) {
    dbPort = parsed;
  } else {
    console.warn(`⚠️  Ignoring invalid DB_PORT value "${process.env.DB_PORT}"; using default 3306`);
  }
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: dbPort,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'carlosdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// sanity check at startup
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✔️  MySQL pool created and connection verified');
    conn.release();
  } catch (err) {
    console.error('❌  Unable to connect to MySQL. Make sure the database server is running and credentials are correct.');
    console.error(err);
  }
})();

// GET all employees
app.get('/employees', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employees');
    res.json(rows);
  } catch (err) {
    console.error('GET /employees error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST - add new employee
app.post('/employees', async (req, res) => {
  const { first_name, last_name, address, city, state, zip, email, salary } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO employees (first_name,last_name,address,city,state,zip,email,salary) VALUES (?,?,?,?,?,?,?,?)',
      [first_name, last_name, address, city, state, zip, email, salary]
    );
    const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT - update employee
app.put('/employees/:id', async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, email, birthdate, salary } = req.body;
  try {
    await pool.query(
      'UPDATE employees SET first_name=?, last_name=?, email=?, birthdate=?, salary=? WHERE employee_id=?',
      [first_name, last_name, email, birthdate, salary, id]
    );
    const [rows] = await pool.query('SELECT * FROM employees WHERE employee_id=?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE - remove employee
app.delete('/employees/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM employees WHERE employee_id=?', [id]);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));


