const express = require('express');
const router  = express.Router();
const db      = require('../db');

function auth(req, res, next) {
    if (req.session?.admin) return next();
    res.status(401).json({ error: 'Unauthorised' });
}

// ── Auth ──────────────────────────────────────────────────────────
router.post('/login', (req, res) => {
    if (req.body.password === process.env.ADMIN_PASSWORD) {
        req.session.admin = true;
        return res.json({ success: true });
    }
    res.status(403).json({ error: 'Incorrect password.' });
});
router.post('/logout', (req, res) => { req.session.destroy(); res.json({ success: true }); });
router.get('/check',   (req, res) => res.json({ authenticated: !!req.session?.admin }));

// ── Stats ─────────────────────────────────────────────────────────
router.get('/stats', auth, (req, res) => res.json(db.getStats()));

// ── Leads ─────────────────────────────────────────────────────────
router.get('/contacts',             auth, (req,res) => res.json(db.getContacts()));
router.patch('/contacts/:id/status',auth, (req,res) => { db.updateContactStatus(req.params.id, req.body.status); res.json({success:true}); });
router.delete('/contacts/:id',      auth, (req,res) => { db.deleteContact(req.params.id); res.json({success:true}); });
router.get('/kickoffs',             auth, (req,res) => res.json(db.getKickoffs()));
router.patch('/kickoffs/:id/status',auth, (req,res) => { db.updateKickoffStatus(req.params.id, req.body.status); res.json({success:true}); });
router.delete('/kickoffs/:id',      auth, (req,res) => { db.deleteKickoff(req.params.id); res.json({success:true}); });

// ── Clients ───────────────────────────────────────────────────────
router.get('/clients',      auth, (req,res) => res.json(db.getClients()));
router.get('/clients/:id',  auth, (req,res) => {
    const client   = db.getClient(req.params.id);
    const projects = db.getProjectsByClient(req.params.id);
    const payments = db.getPaymentsByClient(req.params.id);
    res.json({ client, projects, payments });
});
router.post('/clients',     auth, (req,res) => res.json(db.insertClient(req.body)));
router.patch('/clients/:id',auth, (req,res) => res.json(db.updateClient(req.params.id, req.body)));
router.delete('/clients/:id',auth,(req,res) => { db.deleteClient(req.params.id); res.json({success:true}); });

// Convert lead → client
router.post('/clients/from-lead', auth, (req, res) => {
    const { name, email, phone, company, site_type, notes, source_type, source_id } = req.body;
    const client = db.insertClient({ name, email, phone, company, site_type, notes, status: 'active' });
    if (source_type === 'contact')  db.updateContactStatus(source_id, 'contacted');
    if (source_type === 'kickoff')  db.updateKickoffStatus(source_id, 'contacted');
    res.json(client);
});

// ── Projects ──────────────────────────────────────────────────────
router.get('/projects',      auth, (req,res) => res.json(db.getProjects()));
router.post('/projects',     auth, (req,res) => res.json(db.insertProject(req.body)));
router.patch('/projects/:id',auth, (req,res) => res.json(db.updateProject(req.params.id, req.body)));
router.delete('/projects/:id',auth,(req,res) => { db.deleteProject(req.params.id); res.json({success:true}); });

// ── Payments ──────────────────────────────────────────────────────
router.get('/payments',      auth, (req,res) => res.json(db.getPayments()));
router.post('/payments',     auth, (req,res) => res.json(db.insertPayment(req.body)));
router.patch('/payments/:id',auth, (req,res) => res.json(db.updatePayment(req.params.id, req.body)));
router.delete('/payments/:id',auth,(req,res) => { db.deletePayment(req.params.id); res.json({success:true}); });

module.exports = router;
