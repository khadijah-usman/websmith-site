const fs   = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DIR)) fs.mkdirSync(DIR, { recursive: true });

const FILES = {
    contacts: path.join(DIR, 'contacts.json'),
    kickoffs:  path.join(DIR, 'kickoffs.json'),
    clients:   path.join(DIR, 'clients.json'),
    projects:  path.join(DIR, 'projects.json'),
    payments:  path.join(DIR, 'payments.json'),
};

Object.values(FILES).forEach(f => { if (!fs.existsSync(f)) fs.writeFileSync(f, '[]'); });

function read(key)       { return JSON.parse(fs.readFileSync(FILES[key], 'utf8')); }
function write(key, data){ fs.writeFileSync(FILES[key], JSON.stringify(data, null, 2)); }
function nextId(rows)    { return rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1; }
function now()           { return new Date().toISOString().replace('T',' ').slice(0,19); }

const db = {
    // ── Contacts ────────────────────────────────────────────────
    insertContact(d) {
        const rows = read('contacts');
        const row  = { id: nextId(rows), ...d, status:'new', created_at: now() };
        rows.unshift(row); write('contacts', rows); return row;
    },
    getContacts()           { return read('contacts'); },
    updateContactStatus(id,status) {
        const rows = read('contacts');
        const r = rows.find(r => r.id === +id); if (r) r.status = status;
        write('contacts', rows);
    },
    deleteContact(id) { write('contacts', read('contacts').filter(r => r.id !== +id)); },

    // ── Kickoffs ─────────────────────────────────────────────────
    insertKickoff(d) {
        const rows = read('kickoffs');
        const row  = { id: nextId(rows), ...d, status:'new', created_at: now() };
        rows.unshift(row); write('kickoffs', rows); return row;
    },
    getKickoffs()           { return read('kickoffs'); },
    updateKickoffStatus(id,status) {
        const rows = read('kickoffs');
        const r = rows.find(r => r.id === +id); if (r) r.status = status;
        write('kickoffs', rows);
    },
    deleteKickoff(id) { write('kickoffs', read('kickoffs').filter(r => r.id !== +id)); },

    // ── Clients ──────────────────────────────────────────────────
    insertClient(d) {
        const rows = read('clients');
        const row  = { id: nextId(rows), ...d, status: d.status||'active', created_at: now() };
        rows.unshift(row); write('clients', rows); return row;
    },
    getClients()        { return read('clients'); },
    getClient(id)       { return read('clients').find(r => r.id === +id) || null; },
    updateClient(id, d) {
        const rows = read('clients');
        const i = rows.findIndex(r => r.id === +id);
        if (i !== -1) rows[i] = { ...rows[i], ...d };
        write('clients', rows); return rows[i];
    },
    deleteClient(id)    { write('clients', read('clients').filter(r => r.id !== +id)); },

    // ── Projects ─────────────────────────────────────────────────
    insertProject(d) {
        const rows = read('projects');
        const row  = { id: nextId(rows), ...d, progress: d.progress||0, status: d.status||'discovery', created_at: now() };
        rows.unshift(row); write('projects', rows); return row;
    },
    getProjects()        { return read('projects'); },
    getProject(id)       { return read('projects').find(r => r.id === +id) || null; },
    getProjectsByClient(clientId) { return read('projects').filter(r => r.client_id === +clientId); },
    updateProject(id, d) {
        const rows = read('projects');
        const i = rows.findIndex(r => r.id === +id);
        if (i !== -1) rows[i] = { ...rows[i], ...d };
        write('projects', rows); return rows[i];
    },
    deleteProject(id)    { write('projects', read('projects').filter(r => r.id !== +id)); },

    // ── Payments ─────────────────────────────────────────────────
    insertPayment(d) {
        const rows = read('payments');
        const row  = { id: nextId(rows), ...d, status: d.status||'pending', created_at: now() };
        rows.unshift(row); write('payments', rows); return row;
    },
    getPayments()        { return read('payments'); },
    getPaymentsByClient(clientId) { return read('payments').filter(r => r.client_id === +clientId); },
    updatePayment(id, d) {
        const rows = read('payments');
        const i = rows.findIndex(r => r.id === +id);
        if (i !== -1) rows[i] = { ...rows[i], ...d };
        write('payments', rows); return rows[i];
    },
    deletePayment(id)    { write('payments', read('payments').filter(r => r.id !== +id)); },

    // ── Stats ────────────────────────────────────────────────────
    getStats() {
        const contacts = read('contacts'), kickoffs = read('kickoffs');
        const clients  = read('clients'),  projects = read('projects'), payments = read('payments');
        const today    = now().slice(0,10);
        const paid     = payments.filter(p => p.status === 'paid').reduce((s,p) => s + (+p.amount||0), 0);
        const pending  = payments.filter(p => p.status === 'pending').reduce((s,p) => s + (+p.amount||0), 0);
        const overdue  = payments.filter(p => p.status === 'overdue').length;
        return {
            total_contacts:    contacts.length,
            total_kickoffs:    kickoffs.length,
            new_contacts:      contacts.filter(r => r.status==='new').length,
            new_kickoffs:      kickoffs.filter(r => r.status==='new').length,
            today_contacts:    contacts.filter(r => r.created_at.startsWith(today)).length,
            today_kickoffs:    kickoffs.filter(r => r.created_at.startsWith(today)).length,
            total_clients:     clients.length,
            active_clients:    clients.filter(c => c.status==='active').length,
            active_projects:   projects.filter(p => p.status !== 'launched' && p.status !== 'cancelled').length,
            launched_projects: projects.filter(p => p.status === 'launched').length,
            total_revenue:     paid,
            pending_revenue:   pending,
            overdue_count:     overdue,
            new_leads:         contacts.filter(r=>r.status==='new').length + kickoffs.filter(r=>r.status==='new').length,
        };
    },
};

module.exports = db;
