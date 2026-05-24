const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

/* ================= ROOT ROUTE ================= */
app.get('/', (req, res) => {
  res.send('✅ SkillMirror API is running...');
});

/* ================= REGISTER (FIXED) ================= */
app.post('/register', (req, res) => {
  console.log("📥 Register Request:", req.body);

  const { name, email, password } = req.body;

  // ✅ Validation
  if (!name || !email || !password) {
    return res.status(400).send('All fields are required');
  }

  // ✅ STEP 1: Check if user exists
  db.query(
    'SELECT * FROM users WHERE email = ?',
    [email],
    async (err, results) => {

      if (err) {
        console.error("❌ DB ERROR:", err);
        return res.status(500).send('Database error');
      }

      if (results.length > 0) {
        return res.status(400).send('User already exists');
      }

      try {
        // ✅ STEP 2: Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ STEP 3: Insert user
        db.query(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, hashedPassword],
          (err) => {

            if (err) {
              console.error("❌ INSERT ERROR:", err);
              return res.status(500).send('Database insert error');
            }

            res.send('Registered successfully');
          }
        );

      } catch (error) {
        console.error("❌ HASH ERROR:", error);
        res.status(500).send('Server error');
      }
    }
  );
});

/* ================= LOGIN ================= */
app.post('/login', (req, res) => {
  console.log("📥 Login Request:", req.body);

  const { email, password } = req.body;

  // ✅ Validation
  if (!email || !password) {
    return res.status(400).send('All fields are required');
  }

  db.query(
    'SELECT * FROM users WHERE email = ?',
    [email],
    async (err, results) => {

      if (err) {
        console.error("❌ DB ERROR:", err);
        return res.status(500).send('Server error');
      }

      if (results.length === 0) {
        return res.status(400).send('User not found');
      }

      const user = results[0];

      try {
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
          return res.status(400).send('Wrong password');
        }

        delete user.password;

        res.send({
          message: 'Login success',
          user
        });

      } catch (error) {
        console.error("❌ BCRYPT ERROR:", error);
        res.status(500).send('Server error');
      }
    }
  );
});

/* ================= SERVER ================= */
app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});