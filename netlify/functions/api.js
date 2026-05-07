const { createClient } = require('@supabase/supabase-js');
const jwt = require('jsonwebtoken');

// ── Supabase client ───────────────────────────────────────────────
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
);

// ── Helpers ───────────────────────────────────────────────────────
const CORS = {
    'Content-Type':                'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers':'Content-Type, Authorization',
    'Access-Control-Allow-Methods':'GET, POST, PATCH, DELETE, OPTIONS',
};

function ok(body, code = 200)  { return { statusCode: code, headers: CORS, body: JSON.stringify(body) }; }
function err(code, msg)        { return { statusCode: code, headers: CORS, body: JSON.stringify({ error: msg }) }; }
function parse(raw)            { try { return JSON.parse(raw || '{}'); } catch { return {}; } }

function signToken()  { return jwt.sign({ admin: true }, process.env.JWT_SECRET, { expiresIn: '12h' }); }
function checkToken(event) {
    const auth = event.headers?.authorization || event.headers?.Authorization || '';
    const token = auth.replace('Bearer ', '');
    try { return jwt.verify(token, process.env.JWT_SECRET); } catch { return null; }
}

// Extract path: /.netlify/functions/api/contact → /contact
function parsePath(event) {
    return event.path
        .replace(/^\/.netlify\/functions\/api/, '')
        .replace(/^\/api/, '')
        || '/';
}

// ── Main handler ──────────────────────────────────────────────────
exports.handler = async (event) => {
    if (event.httpMethod === 'OPTIONS') return ok({});

    const method = event.httpMethod;
    const path   = parsePath(event);
    const body   = parse(event.body);

    // ── Public: contact form ──────────────────────────────────────
    if (method === 'POST' && path === '/contact') {
        const { name, email, project, budget, message } = body;
        if (!name || !email || !message) return err(400, 'Name, email and message required.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err(400, 'Invalid email.');
        const { data, error } = await supabase.from('contacts').insert([{
            name: name.trim(), email: email.trim().toLowerCase(),
            project_type: project || null, budget: budget || null, message: message.trim()
        }]).select().single();
        if (error) return err(500, error.message);
        return ok({ success: true, id: data.id }, 201);
    }

    // ── Public: kickoff form ──────────────────────────────────────
    if (method === 'POST' && path === '/kickoff') {
        const a = body;
        const { data, error } = await supabase.from('kickoff_submissions').insert([{
            site_type:        a.type,
            business_name:    a.about?.name,
            business_desc:    a.about?.desc,
            has_website:      a.existing?.hasWebsite,
            existing_url:     a.existing?.url,
            existing_improve: a.existing?.improve,
            features:         Array.isArray(a.features) ? a.features.join(', ') : null,
            feat_other:       a.featOther,
            vibe:             a.vibe,
            ref_url1:         a.references?.url1,
            ref_note1:        a.references?.note1,
            ref_url2:         a.references?.url2,
            ref_note2:        a.references?.note2,
            brand_notes:      a.brand,
            content_ready:    a.content,
            deadline:         a.deadline,
            goal:             a.goal,
            est_tier:         a.estimate?.tier,
            est_price:        a.estimate?.price,
        }]).select().single();
        if (error) return err(500, error.message);
        return ok({ success: true, id: data.id }, 201);
    }

    // ── Admin: login (no auth required) ──────────────────────────
    if (method === 'POST' && path === '/admin/login') {
        if (body.password !== process.env.ADMIN_PASSWORD) return err(403, 'Incorrect password.');
        return ok({ success: true, token: signToken() });
    }

    // ── All other admin routes require JWT ────────────────────────
    if (!path.startsWith('/admin/') && path !== '/admin/check' && path !== '/admin/stats') {
        // Not an admin route — 404
    } else {
        if (!checkToken(event)) return err(401, 'Unauthorised');
    }

    // ── Admin: check ──────────────────────────────────────────────
    if (path === '/admin/check') {
        if (!checkToken(event)) return ok({ authenticated: false });
        return ok({ authenticated: true });
    }

    // ── Admin: stats ─────────────────────────────────────────────
    if (method === 'GET' && path === '/admin/stats') {
        const [c, k, cl, pr, pa] = await Promise.all([
            supabase.from('contacts').select('status, created_at'),
            supabase.from('kickoff_submissions').select('status, created_at'),
            supabase.from('clients').select('status'),
            supabase.from('projects').select('status'),
            supabase.from('payments').select('status, amount'),
        ]);
        const today = new Date().toISOString().slice(0, 10);
        const contacts = c.data || [], kickoffs = k.data || [];
        const clients  = cl.data|| [], projects = pr.data|| [], payments = pa.data|| [];
        return ok({
            total_contacts:    contacts.length,
            total_kickoffs:    kickoffs.length,
            new_contacts:      contacts.filter(r=>r.status==='new').length,
            new_kickoffs:      kickoffs.filter(r=>r.status==='new').length,
            today_contacts:    contacts.filter(r=>r.created_at?.startsWith(today)).length,
            today_kickoffs:    kickoffs.filter(r=>r.created_at?.startsWith(today)).length,
            total_clients:     clients.length,
            active_clients:    clients.filter(c=>c.status==='active').length,
            active_projects:   projects.filter(p=>p.status!=='launched'&&p.status!=='cancelled').length,
            launched_projects: projects.filter(p=>p.status==='launched').length,
            total_revenue:     payments.filter(p=>p.status==='paid').reduce((s,p)=>s+(+p.amount||0),0),
            pending_revenue:   payments.filter(p=>p.status==='pending').reduce((s,p)=>s+(+p.amount||0),0),
            overdue_count:     payments.filter(p=>p.status==='overdue').length,
            new_leads:         contacts.filter(r=>r.status==='new').length + kickoffs.filter(r=>r.status==='new').length,
        });
    }

    // ── Admin: contacts ───────────────────────────────────────────
    if (path === '/admin/contacts') {
        if (method === 'GET') {
            const { data } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
            return ok(data || []);
        }
    }
    const contactMatch = path.match(/^\/admin\/contacts\/(\d+)\/status$/);
    if (contactMatch && method === 'PATCH') {
        await supabase.from('contacts').update({ status: body.status }).eq('id', +contactMatch[1]);
        return ok({ success: true });
    }
    const contactDel = path.match(/^\/admin\/contacts\/(\d+)$/);
    if (contactDel && method === 'DELETE') {
        await supabase.from('contacts').delete().eq('id', +contactDel[1]);
        return ok({ success: true });
    }

    // ── Admin: kickoffs ───────────────────────────────────────────
    if (path === '/admin/kickoffs') {
        if (method === 'GET') {
            const { data } = await supabase.from('kickoff_submissions').select('*').order('created_at', { ascending: false });
            return ok(data || []);
        }
    }
    const kickoffMatch = path.match(/^\/admin\/kickoffs\/(\d+)\/status$/);
    if (kickoffMatch && method === 'PATCH') {
        await supabase.from('kickoff_submissions').update({ status: body.status }).eq('id', +kickoffMatch[1]);
        return ok({ success: true });
    }
    const kickoffDel = path.match(/^\/admin\/kickoffs\/(\d+)$/);
    if (kickoffDel && method === 'DELETE') {
        await supabase.from('kickoff_submissions').delete().eq('id', +kickoffDel[1]);
        return ok({ success: true });
    }

    // ── Admin: clients ────────────────────────────────────────────
    if (path === '/admin/clients' && method === 'GET') {
        const { data } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
        return ok(data || []);
    }
    if (path === '/admin/clients' && method === 'POST') {
        const { data, error } = await supabase.from('clients').insert([body]).select().single();
        if (error) return err(500, error.message);
        return ok(data, 201);
    }
    if (path === '/admin/clients/from-lead' && method === 'POST') {
        const { source_type, source_id, ...clientData } = body;
        const { data, error } = await supabase.from('clients').insert([{ ...clientData, status: 'active' }]).select().single();
        if (error) return err(500, error.message);
        if (source_type === 'contact') await supabase.from('contacts').update({ status: 'contacted' }).eq('id', +source_id);
        if (source_type === 'kickoff') await supabase.from('kickoff_submissions').update({ status: 'contacted' }).eq('id', +source_id);
        return ok(data, 201);
    }
    const clientById = path.match(/^\/admin\/clients\/(\d+)$/);
    if (clientById) {
        const id = +clientById[1];
        if (method === 'GET') {
            const [{ data: client }, { data: projects }, { data: payments }] = await Promise.all([
                supabase.from('clients').select('*').eq('id', id).single(),
                supabase.from('projects').select('*').eq('client_id', id).order('created_at', { ascending: false }),
                supabase.from('payments').select('*').eq('client_id', id).order('created_at', { ascending: false }),
            ]);
            return ok({ client, projects: projects || [], payments: payments || [] });
        }
        if (method === 'PATCH') {
            const { data, error } = await supabase.from('clients').update(body).eq('id', id).select().single();
            if (error) return err(500, error.message);
            return ok(data);
        }
        if (method === 'DELETE') {
            await supabase.from('clients').delete().eq('id', id);
            return ok({ success: true });
        }
    }

    // ── Admin: projects ───────────────────────────────────────────
    if (path === '/admin/projects' && method === 'GET') {
        const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        return ok(data || []);
    }
    if (path === '/admin/projects' && method === 'POST') {
        const { data, error } = await supabase.from('projects').insert([body]).select().single();
        if (error) return err(500, error.message);
        return ok(data, 201);
    }
    const projectById = path.match(/^\/admin\/projects\/(\d+)$/);
    if (projectById) {
        const id = +projectById[1];
        if (method === 'PATCH') {
            const { data, error } = await supabase.from('projects').update(body).eq('id', id).select().single();
            if (error) return err(500, error.message);
            return ok(data);
        }
        if (method === 'DELETE') {
            await supabase.from('projects').delete().eq('id', id);
            return ok({ success: true });
        }
    }

    // ── Admin: payments ───────────────────────────────────────────
    if (path === '/admin/payments' && method === 'GET') {
        const { data } = await supabase.from('payments').select('*').order('created_at', { ascending: false });
        return ok(data || []);
    }
    if (path === '/admin/payments' && method === 'POST') {
        const { data, error } = await supabase.from('payments').insert([body]).select().single();
        if (error) return err(500, error.message);
        return ok(data, 201);
    }
    const paymentById = path.match(/^\/admin\/payments\/(\d+)$/);
    if (paymentById) {
        const id = +paymentById[1];
        if (method === 'PATCH') {
            const { data, error } = await supabase.from('payments').update(body).eq('id', id).select().single();
            if (error) return err(500, error.message);
            return ok(data);
        }
        if (method === 'DELETE') {
            await supabase.from('payments').delete().eq('id', id);
            return ok({ success: true });
        }
    }

    return err(404, 'Not found');
};
