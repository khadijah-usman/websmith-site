const express = require('express');
const router  = express.Router();
const db      = require('../db');

router.post('/', (req, res) => {
    const { name, email, project, budget, message } = req.body;

    if (!name || !email || !message)
        return res.status(400).json({ error: 'Name, email and message are required.' });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return res.status(400).json({ error: 'Invalid email address.' });

    try {
        const row = db.insertContact({
            name:         name.trim(),
            email:        email.trim().toLowerCase(),
            project_type: project || null,
            budget:       budget  || null,
            message:      message.trim(),
        });
        res.status(201).json({ success: true, id: row.id });
    } catch (err) {
        console.error('Contact error:', err);
        res.status(500).json({ error: 'Failed to save. Please try again.' });
    }
});

module.exports = router;
