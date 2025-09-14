// controllers/storeOwnerController.js
const pool = require('../config/db');

exports.getStoreDashboard = async (req, res) => {
    const ownerId = req.user.user.id; // Get the ID of the logged-in store owner

    try {
        // Step 1: Find the store associated with the logged-in owner
        const [store] = await pool.query('SELECT id, name, address FROM stores WHERE owner_id = ?', [ownerId]);
        if (store.length === 0) {
            return res.status(404).json({ msg: 'Store not found for this user' });
        }
        const storeId = store[0].id;

        // Step 2: Get the average rating for the store
        const [avgRatingResult] = await pool.query('SELECT AVG(rating) AS averageRating FROM ratings WHERE store_id = ?', [storeId]);
        const averageRating = avgRatingResult[0].averageRating ? parseFloat(avgRatingResult[0].averageRating).toFixed(2) : 'No ratings yet';

        // Step 3: Get a list of users who have submitted ratings
        const [ratedUsers] = await pool.query(
            `SELECT u.name, u.email, r.rating, r.created_at
            FROM ratings r
            JOIN users u ON r.user_id = u.id
            WHERE r.store_id = ?`,
            [storeId]
        );

        res.json({
            storeDetails: store[0],
            averageRating,
            ratedUsers,
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};