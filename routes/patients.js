const express = require('express');
const router = express.Router();
const pool = require('../db');  // Assuming you've exported the pool from your db.js file.

router.get('/', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM patients'); // Replace with your actual query
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred.' });
    }
});

module.exports = router;