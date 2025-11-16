import pool from '../config/db.js';

// ✅ Get donations filtered by location and item
export const getFilteredDonations = async (req, res) => {
  const { location, item } = req.query;

  try {
    let query = `
      SELECT d.*, i.name AS item_name 
      FROM donations d
      JOIN items i ON d.item_id = i.id
      WHERE d.status = 'available'
    `;
    const values = [];

    if (location) {
      values.push(location);
      query += ` AND d.location = $${values.length}`;
    }

    if (item) {
      values.push(item);
      query += ` AND i.name ILIKE $${values.length}`;
    }

    const result = await pool.query(query, values);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error filtering donations:', error);
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
};

// ✅ Add a new donation
export const addDonation = async (req, res) => {
  const { title, description, quantity, pickupLocation, donorId } = req.body;

  const location = pickupLocation;
  const donor_id = donorId;
  const image_url = null;

  try {
    let itemResult = await pool.query(
      `SELECT id FROM items WHERE name ILIKE $1`,
      [title]
    );

    let item_id;

    if (itemResult.rows.length === 0) {
      const insertItem = await pool.query(
        `INSERT INTO items (name) VALUES ($1) RETURNING id`,
        [title]
      );
      item_id = insertItem.rows[0].id;
    } else {
      item_id = itemResult.rows[0].id;
    }

    const result = await pool.query(
      `INSERT INTO donations (item_id, description, quantity, image_url, location, donor_id, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [item_id, description, quantity, image_url, location, donor_id, 'available']
    );

    res.status(201).json({ message: 'Donation added successfully', donation: result.rows[0] });
  } catch (error) {
    console.error('Error adding donation:', error);
    res.status(500).json({ error: 'Failed to add donation' });
  }
};

// ✅ Get active donations by donor ID
export const getActiveDonations = async (req, res) => {
  const { donorId } = req.query;

  try {
    const result = await pool.query(
      `SELECT d.*, i.name AS item_name 
       FROM donations d
       JOIN items i ON d.item_id = i.id
       WHERE d.donor_id = $1 AND d.status = 'available'`,
      [donorId]
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching active donations:', error);
    res.status(500).json({ error: 'Failed to fetch active donations' });
  }
};

// ✅ Get pending donations by donor ID
export const getPendingDonations = async (req, res) => {
  const { donorId } = req.query;

  try {
    const result = await pool.query(
      `SELECT d.*, i.name AS item_name 
       FROM donations d
       JOIN items i ON d.item_id = i.id
       WHERE d.donor_id = $1 AND d.status = 'pending'`,
      [donorId]
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching pending donations:', error);
    res.status(500).json({ error: 'Failed to fetch pending donations' });
  }
};

// ✅ NEW: Get all available donations (for receiver)
export const getAvailableDonations = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.*, i.name AS item_name 
       FROM donations d
       JOIN items i ON d.item_id = i.id
       WHERE d.status = 'available'`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching available donations:', error);
    res.status(500).json({ error: 'Failed to fetch available donations' });
  }
};
