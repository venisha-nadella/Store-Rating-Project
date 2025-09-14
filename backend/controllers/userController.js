// controllers/userController.js
const pool = require('../config/db');

exports.getStores = async (req, res) => {
  try {
    const userId = req.user.user.id;
    const { name, address } = req.query;

    let query = `
      SELECT
        s.id,
        s.name,
        s.address,
        COALESCE(AVG(r_all.rating), 0) AS overallRating,
        COALESCE(r_user.rating, 0) AS userSubmittedRating
      FROM stores s
      LEFT JOIN ratings r_all ON s.id = r_all.store_id
      LEFT JOIN ratings r_user ON s.id = r_user.store_id AND r_user.user_id = ?
      WHERE 1=1
    `;
    const params = [userId];

    if (name) {
      query += ` AND s.name LIKE ?`;
      params.push(`%${name}%`);
    }

    if (address) {
      query += ` AND s.address LIKE ?`;
      params.push(`%${address}%`);
    }

    query += ` GROUP BY s.id, s.name, s.address`;

    const [stores] = await pool.query(query, params);
    res.json(stores);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

exports.submitRating = async (req, res) => {
  const userId = req.user.user.id;
  const { storeId, rating } = req.body;

  if (!storeId || !rating) {
    return res.status(400).json({ msg: 'Store ID and rating are required' });
  }

  // Validate that the rating is between 1 and 5
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ msg: 'Rating must be between 1 and 5' });
  }

  try {
    const query = `
      INSERT INTO ratings (user_id, store_id, rating) 
      VALUES (?, ?, ?) 
      ON DUPLICATE KEY UPDATE rating = ?;
    `;
    const params = [userId, storeId, rating, rating];
    
    await pool.query(query, params);

    res.status(200).json({ msg: 'Rating submitted successfully' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};