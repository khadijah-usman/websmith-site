const express = require('express');
const router  = express.Router();
const db      = require('../db');

router.post('/', (req, res) => {
    const a = req.body;
    try {
        const row = db.insertKickoff({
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
        });
        res.status(201).json({ success: true, id: row.id });
    } catch (err) {
        console.error('Kickoff error:', err);
        res.status(500).json({ error: 'Failed to save. Please try again.' });
    }
});

module.exports = router;
