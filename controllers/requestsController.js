import pool from '../config/db.js';

// Create a new request
export const createRequest = async (req, res) => {
  const { donation_id, receiver_id } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO requests (donation_id, receiver_id)
       VALUES ($1, $2) RETURNING *`,
      [donation_id, receiver_id]
    );

    // ✅ Fetch donor, donation, and receiver info for the notification
    const info = await pool.query(`
      SELECT 
        u.name AS donor_name,
        u.email AS donor_email,
        d.description AS donation_description,
        r.name AS receiver_name
      FROM donations d
      JOIN users u ON d.donor_id = u.id
      JOIN users r ON $2 = r.id
      WHERE d.id = $1
    `, [donation_id, receiver_id]);

    const donor = info.rows[0];

    // ✅ Simulated notification (console log)
    console.log(`🔔 Donor ${donor.donor_name} (${donor.donor_email}) — your donation "${donor.donation_description}" has been requested by ${donor.receiver_name}.`);

    res.status(201).json({ message: 'Request created successfully', request: result.rows[0] });
  } catch (error) {
    console.error('Error creating request:', error);
    res.status(500).json({ error: 'Failed to create request' });
  }
};

// Get all requests (optional)
export const getAllRequests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.*, u.name AS receiver_name, d.description AS donation_description
       FROM requests r
       JOIN users u ON r.receiver_id = u.id
       JOIN donations d ON r.donation_id = d.id`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

// Update request status (approve/reject)
export const updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    const result = await pool.query(
      `UPDATE requests SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // ✅ New logic: if approved, reject others and mark donation as collected
    if (status === 'approved') {
      // Reject all other requests for the same donation
      await pool.query(
        `UPDATE requests SET status = 'rejected' WHERE donation_id = (
          SELECT donation_id FROM requests WHERE id = $1
        ) AND id != $1`,
        [id]
      );

      // Mark donation as collected
      await pool.query(
        `UPDATE donations SET status = 'collected' WHERE id = (
          SELECT donation_id FROM requests WHERE id = $1
        )`,
        [id]
      );
    }

    res.status(200).json({ message: 'Request status updated', request: result.rows[0] });
  } catch (error) {
    console.error('Error updating request:', error);
    res.status(500).json({ error: 'Failed to update request' });
  }
}; 