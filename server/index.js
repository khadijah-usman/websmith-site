require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const express = require('express');
const cors    = require('cors');
const session = require('express-session');
const path    = require('path');
const fs      = require('fs');

// Ensure data directory exists
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret:            process.env.SESSION_SECRET || 'websmith-secret',
    resave:            false,
    saveUninitialized: false,
    cookie:            { maxAge: 8 * 60 * 60 * 1000, httpOnly: true }, // 8 hours
}));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..')));

// API routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/kickoff', require('./routes/kickoff'));
app.use('/api/admin',   require('./routes/admin'));

// Fallback: serve index.html for any unmatched route
app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' });
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n  ⚒  Websmith server running`);
    console.log(`  →  http://localhost:${PORT}`);
    console.log(`  →  http://localhost:${PORT}/admin.html`);
    console.log(`  →  Admin password: ${process.env.ADMIN_PASSWORD}\n`);
});
