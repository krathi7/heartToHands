import pool from '../config/db.js'; 
import bcrypt from 'bcrypt';

const saltRounds = 10;

export const registerUser = async (req, res) => {
  const { name, email, password, role, phone, location } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, phone, location)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [name, email, hashedPassword, role, phone, location]
    );

    res.status(201).json({ message: "User registered successfully", userId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Exclude password from response
    delete user.password;

    res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
