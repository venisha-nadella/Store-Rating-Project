// controllers/adminController.js
const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.addUser = async (req, res) => {
    const { name, email, password, address, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ msg: 'Please provide all required fields' });
    }

    try {
        // Check if the user already exists
        const [existingUser] = await pool.query('SELECT email FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({ msg: 'User with this email already exists' });
        }

        // Hash the password before saving
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert the new user into the database
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, address, role]
        );

        res.status(201).json({ msg: 'User added successfully', userId: result.insertId });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};
exports.addStore = async (req, res) => {
    const { name, address, owner_id } = req.body;

    if (!name || !owner_id) {
        return res.status(400).json({ msg: 'Please provide store name and owner ID' });
    }

    try {
        // Optional: Check if the owner_id exists and is a store_owner
        const [ownerRows] = await pool.query(
            'SELECT role FROM users WHERE id = ? AND role = "store_owner"',
            [owner_id]
        );
        if (ownerRows.length === 0) {
            return res.status(400).json({ msg: 'Invalid owner ID or user is not a store owner' });
        }

        const [result] = await pool.query(
            'INSERT INTO stores (name, address, owner_id) VALUES (?, ?, ?)',
            [name, address, owner_id]
        );

        res.status(201).json({ msg: 'Store added successfully', storeId: result.insertId });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};
exports.getDashboardMetrics = async (req, res) => {
    try {
        const [usersCount] = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');
        const [storesCount] = await pool.query('SELECT COUNT(*) AS totalStores FROM stores');
        const [ratingsCount] = await pool.query('SELECT COUNT(*) AS totalRatings FROM ratings');

        res.json({
            totalUsers: usersCount[0].totalUsers,
            totalStores: storesCount[0].totalStores,
            totalRatings: ratingsCount[0].totalRatings,
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// Function to view a list of users with filtering and sorting
exports.getUsers = async (req, res) => {
    try {
        const { name, email, address, role, sort, order = 'ASC' } = req.query;
        let query = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
        const params = [];

        if (name) {
            query += ' AND name LIKE ?';
            params.push(`%${name}%`);
        }
        if (email) {
            query += ' AND email LIKE ?';
            params.push(`%${email}%`);
        }
        if (address) {
            query += ' AND address LIKE ?';
            params.push(`%${address}%`);
        }
        if (role) {
            query += ' AND role = ?';
            params.push(role);
        }

        if (sort) {
            const validSortColumns = ['name', 'email', 'address', 'role'];
            const safeSort = validSortColumns.includes(sort) ? sort : 'id';
            const safeOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
            query += ` ORDER BY ${safeSort} ${safeOrder}`;
        }
        
        const [users] = await pool.query(query, params);
        res.json(users);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// Function to view a list of stores with filtering and sorting
exports.getStores = async (req, res) => {
    try {
        const { name, address, sort, order = 'ASC' } = req.query;
        let query = 'SELECT id, name, address FROM stores WHERE 1=1';
        const params = [];

        if (name) {
            query += ' AND name LIKE ?';
            params.push(`%${name}%`);
        }
        if (address) {
            query += ' AND address LIKE ?';
            params.push(`%${address}%`);
        }

        if (sort) {
            const validSortColumns = ['name', 'address'];
            const safeSort = validSortColumns.includes(sort) ? sort : 'id';
            const safeOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
            query += ` ORDER BY ${safeSort} ${safeOrder}`;
        }

        const [stores] = await pool.query(query, params);
        res.json(stores);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};
exports.getStoreDetails = async (req, res) => {
    const { id } = req.params;

    try {
        // Query to get store details
        const [store] = await pool.query('SELECT * FROM stores WHERE id = ?', [id]);
        if (store.length === 0) {
            return res.status(404).json({ msg: 'Store not found' });
        }

        // Query to get the average rating of the store
        const [ratings] = await pool.query('SELECT AVG(rating) AS averageRating FROM ratings WHERE store_id = ?', [id]);
        const averageRating = ratings[0].averageRating ? parseFloat(ratings[0].averageRating).toFixed(2) : 'No ratings yet';

        res.json({
            ...store[0],
            rating: averageRating,
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};