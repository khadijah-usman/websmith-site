// ================================
// WEBSMITH — Brand Quiz + Mood Board
// ================================

const answers = { industry: null, personality: [], color: null, audience: null, vibe: null };

// ── Mood Board Themes ──────────────────────────────────────────────
const moodBoards = {
    darkDigital: {
        name: 'Dark Digital',
        subtitle: 'Futuristic, high-contrast, and unapologetically bold. Your brand lives where technology meets art.',
        colors: [
            { hex: '#0A0E1A', name: 'Abyss' },
            { hex: '#1A1F35', name: 'Midnight' },
            { hex: '#0F3460', name: 'Electric Navy' },
            { hex: '#16C8FF', name: 'Neon Cyan' },
            { hex: '#FFFFFF', name: 'Pure White' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Bold. Geometric. Forward.' },
            { role: 'Body', name: 'Space Mono', sample: 'Precise, technical, readable.' }
        ],
        keywords: ['Future-forward', 'High-contrast', 'Technical', 'Electric', 'Immersive', 'Precise'],
        styleNote: 'Sharp edges, glowing accents, deep dark backgrounds. Every element feels like it belongs to tomorrow.',
        direction: 'A brand that commands attention in the digital space. The aesthetic is rooted in technology culture — clean grids, electric color pops against void-dark backgrounds, and typography with serious authority.',
        photography: 'Dark studio shots, neon-lit close-ups, screen reflections, abstract tech imagery.',
        pattern: 'Circuit-board grids, geometric tesselations, scanline textures.'
    },
    boldStreetWear: {
        name: 'Bold Streetwear',
        subtitle: 'Raw, cultural, and impossible to ignore. Your brand is a statement.',
        colors: [
            { hex: '#0D0D0D', name: 'Obsidian' },
            { hex: '#FF2D20', name: 'Drop Red' },
            { hex: '#F5F5F5', name: 'Off White' },
            { hex: '#FFD700', name: 'Gold Rush' },
            { hex: '#1A1A1A', name: 'Charcoal' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'LOUD. RAW. REAL.' },
            { role: 'Body', name: 'Space Mono', sample: 'Direct. No filler. Just truth.' }
        ],
        keywords: ['Cultural', 'Unapologetic', 'Hype', 'Raw', 'Limited', 'Statement'],
        styleNote: 'Heavy type, bold contrast, unexpected layout breaks. Nothing timid — every choice is deliberate and loud.',
        direction: 'Drop-culture aesthetics meet graphic design aggression. The brand is aware of its cultural moment and isn\'t afraid to provoke. Think box logos, oversized type, and images that feel ripped from the streets.',
        photography: 'Urban environments, candid energy, high-contrast black & white mixed with colour pops.',
        pattern: 'Stamp graphics, diagonal stripes, heavy borders, raw collage textures.'
    },
    cleanPremium: {
        name: 'Clean Premium',
        subtitle: 'Effortlessly refined. Your brand says everything by saying less.',
        colors: [
            { hex: '#FAFAFA', name: 'Cloud' },
            { hex: '#F0EDE8', name: 'Linen' },
            { hex: '#1C1C1E', name: 'Graphite' },
            { hex: '#8E8E93', name: 'Silver' },
            { hex: '#D4AF37', name: 'Gold' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Elevated. Considered.' },
            { role: 'Body', name: 'Space Mono', sample: 'Refined, precise, trustworthy.' }
        ],
        keywords: ['Premium', 'Minimal', 'Elevated', 'Considered', 'Timeless', 'Confident'],
        styleNote: 'Generous white space, quiet luxury, impeccable spacing. The restraint IS the design statement.',
        direction: 'The brand communicates quality through what it removes. Ultra-clean layouts, precise grids, and a palette so restrained it becomes luxurious. Every element earns its place.',
        photography: 'Styled flat lays, single-product hero shots, soft natural light, minimal props.',
        pattern: 'Hairline rules, subtle grain textures, refined geometric detail.'
    },
    warmOrganic: {
        name: 'Warm & Organic',
        subtitle: 'Grounded, inviting, and deeply human. Your brand feels like a warm handshake.',
        colors: [
            { hex: '#F5E6D3', name: 'Oat' },
            { hex: '#C4956A', name: 'Terracotta' },
            { hex: '#8B7355', name: 'Bark' },
            { hex: '#4A7C59', name: 'Sage' },
            { hex: '#1C1208', name: 'Rich Earth' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Rooted. Honest. Alive.' },
            { role: 'Body', name: 'Space Mono', sample: 'Conversational, warm, real.' }
        ],
        keywords: ['Organic', 'Handcrafted', 'Warm', 'Inviting', 'Grounded', 'Honest', 'Community'],
        styleNote: 'Earth tones, tactile textures, imperfect beauty. The brand feels hand-touched, not manufactured.',
        direction: 'Warmth radiates from every touchpoint. The visual language draws from nature — clay, wood, linen, leaves. Nothing is over-produced; authenticity is the strategy.',
        photography: 'Natural light, lifestyle moments, hands-on craft, food and people in real settings.',
        pattern: 'Linen textures, hand-drawn marks, botanical illustrations, irregular organic shapes.'
    },
    softEditorial: {
        name: 'Soft Editorial',
        subtitle: 'Poetic, intentional, and quietly powerful. Your brand is read like a beautiful magazine.',
        colors: [
            { hex: '#F9F6F2', name: 'Parchment' },
            { hex: '#E8DDD5', name: 'Blush Bone' },
            { hex: '#B8A9C9', name: 'Lavender Mist' },
            { hex: '#7C6F8E', name: 'Dusk' },
            { hex: '#2D2438', name: 'Deep Plum' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Soft. Considered. Poetic.' },
            { role: 'Body', name: 'Space Mono', sample: 'Quiet confidence, editorial grace.' }
        ],
        keywords: ['Editorial', 'Considered', 'Feminine', 'Refined', 'Poetic', 'Aspirational'],
        styleNote: 'Soft gradients, deliberate negative space, typography with intention. The brand feels like it was art-directed, not just designed.',
        direction: 'An editorial sensibility guides every visual choice. The brand speaks softly but with total authority. Color is used sparingly — each hue is chosen for emotional resonance, not decoration.',
        photography: 'Soft-focus portraiture, skincare and lifestyle close-ups, muted editorial styling.',
        pattern: 'Delicate line art, fine grain textures, watercolour washes, floral micro-details.'
    },
    electricEnergy: {
        name: 'Electric Energy',
        subtitle: 'High-voltage, full-colour, impossible to scroll past. Your brand is pure momentum.',
        colors: [
            { hex: '#FF006E', name: 'Electric Pink' },
            { hex: '#FB5607', name: 'Neon Orange' },
            { hex: '#FFBE0B', name: 'Voltage Yellow' },
            { hex: '#3A86FF', name: 'Plasma Blue' },
            { hex: '#0D0D0D', name: 'Void' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'MAXIMUM ENERGY.' },
            { role: 'Body', name: 'Space Mono', sample: 'Fast, direct, impossible to ignore.' }
        ],
        keywords: ['Vibrant', 'Energetic', 'Loud', 'Youthful', 'Fearless', 'Saturated', 'Alive'],
        styleNote: 'Colour-blocked layouts, maximalist energy, no apologies for taking up space. This brand is the loudest thing in the room.',
        direction: 'The brand turns the contrast dial to 11. Saturated colours collide, type is big and loud, and the overall experience feels like a shot of espresso. Made for an audience that curates their feeds carefully — and this makes the cut.',
        photography: 'Bright studio shoots, bold colour backgrounds, dynamic movement, high saturation.',
        pattern: 'Halftone dots, colour block shapes, bold geometric stripes, duotone overlays.'
    },
    professionalTrust: {
        name: 'Professional Trust',
        subtitle: 'Credible, authoritative, and built to convert. Your brand inspires confidence at first glance.',
        colors: [
            { hex: '#0A1628', name: 'Navy Authority' },
            { hex: '#1E3A5F', name: 'Deep Corporate' },
            { hex: '#2E86AB', name: 'Trust Blue' },
            { hex: '#F0F4F8', name: 'Clean Slate' },
            { hex: '#D4A843', name: 'Gold Standard' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Authority. Clarity. Confidence.' },
            { role: 'Body', name: 'Space Mono', sample: 'Clear, precise, and trustworthy.' }
        ],
        keywords: ['Trustworthy', 'Authoritative', 'Reliable', 'Clear', 'Professional', 'Confident'],
        styleNote: 'Strong hierarchy, navy and gold accents, structured layouts. The brand signals expertise before a word is read.',
        direction: 'The visual identity is built to earn trust instantly. Clean structures, blue-toned palettes, and gold accents signal stability and expertise. The brand looks like it\'s been around long enough to know exactly what it\'s doing.',
        photography: 'Professional headshots, modern office environments, hand-on-device, confident poses.',
        pattern: 'Fine grid textures, subtle navy gradients, thin rule lines, structured geometric forms.'
    },
    modernCreative: {
        name: 'Modern Creative',
        subtitle: 'Innovative, expressive, and built for makers. Your brand is the work and the studio in one.',
        colors: [
            { hex: '#111111', name: 'Studio Black' },
            { hex: '#1B2534', name: 'Dark Slate' },
            { hex: '#B8FF57', name: 'Lime Charge' },
            { hex: '#FF6B35', name: 'Creative Orange' },
            { hex: '#E8E8E8', name: 'Paper White' }
        ],
        fonts: [
            { role: 'Display', name: 'Syne', sample: 'Make. Create. Disrupt.' },
            { role: 'Body', name: 'Space Mono', sample: 'Confident, technical, creative.' }
        ],
        keywords: ['Innovative', 'Expressive', 'Maker', 'Craft', 'Bold', 'Experimental', 'Studio'],
        styleNote: 'Dark canvases with lime green and orange sparks. The brand feels like a creative studio at midnight — productive, electric, alive.',
        direction: 'The brand bridges technical craft and visual expression. Dark, confident backgrounds let the work breathe and the neon accents signal creative energy. It feels like a creative at the height of their craft.',
        photography: 'Behind-the-scenes process shots, tool close-ups, dark studio ambience, dramatic lighting.',
        pattern: 'Grid overlays, blueprint-style line work, halftone textures, technical illustration.'
    }
};

// ── Scoring engine ─────────────────────────────────────────────────
function determineMoodBoard(a) {
    const scores = {
        darkDigital: 0, boldStreetWear: 0, cleanPremium: 0,
        warmOrganic: 0, softEditorial: 0, electricEnergy: 0,
        professionalTrust: 0, modernCreative: 0
    };

    // Industry
    const industryMap = {
        tech:     { darkDigital:3, modernCreative:2, professionalTrust:1 },
        fashion:  { softEditorial:2, boldStreetWear:2, cleanPremium:2 },
        food:     { warmOrganic:3, softEditorial:1, electricEnergy:1 },
        creative: { modernCreative:3, boldStreetWear:2, darkDigital:1 },
        health:   { warmOrganic:2, softEditorial:2, cleanPremium:1 },
        finance:  { professionalTrust:3, cleanPremium:2, darkDigital:1 }
    };
    if (industryMap[a.industry]) Object.entries(industryMap[a.industry]).forEach(([k,v]) => scores[k] += v);

    // Personality (multi)
    const personalityMap = {
        bold:         { boldStreetWear:2, electricEnergy:2, modernCreative:1 },
        minimal:      { cleanPremium:2, softEditorial:2, professionalTrust:1 },
        playful:      { electricEnergy:3, warmOrganic:1 },
        elegant:      { softEditorial:3, cleanPremium:2 },
        edgy:         { boldStreetWear:3, darkDigital:2 },
        warm:         { warmOrganic:3, softEditorial:1 },
        futuristic:   { darkDigital:3, modernCreative:2 },
        professional: { professionalTrust:3, cleanPremium:1 }
    };
    a.personality.forEach(p => {
        if (personalityMap[p]) Object.entries(personalityMap[p]).forEach(([k,v]) => scores[k] += v);
    });

    // Color direction
    const colorMap = {
        dark:    { darkDigital:3, boldStreetWear:2, modernCreative:2 },
        light:   { cleanPremium:3, softEditorial:2, professionalTrust:1 },
        vibrant: { electricEnergy:3, boldStreetWear:2 },
        earth:   { warmOrganic:3, softEditorial:1 },
        cool:    { darkDigital:2, professionalTrust:2, modernCreative:1 },
        muted:   { softEditorial:3, cleanPremium:2, warmOrganic:1 }
    };
    if (colorMap[a.color]) Object.entries(colorMap[a.color]).forEach(([k,v]) => scores[k] += v);

    // Audience
    const audienceMap = {
        young:        { electricEnergy:2, boldStreetWear:2, modernCreative:1 },
        professional: { professionalTrust:2, cleanPremium:2, darkDigital:1 },
        luxury:       { cleanPremium:3, softEditorial:2 },
        everyone:     { warmOrganic:2, electricEnergy:1, professionalTrust:1 }
    };
    if (audienceMap[a.audience]) Object.entries(audienceMap[a.audience]).forEach(([k,v]) => scores[k] += v);

    // Vibe reference
    const vibeMap = {
        athletic:   { boldStreetWear:2, electricEnergy:2, modernCreative:1 },
        premium:    { cleanPremium:3, professionalTrust:1 },
        immersive:  { darkDigital:3, modernCreative:2 },
        editorial:  { softEditorial:3, cleanPremium:1 },
        streetwear: { boldStreetWear:3, electricEnergy:1 },
        craft:      { warmOrganic:3, softEditorial:1 }
    };
    if (vibeMap[a.vibe]) Object.entries(vibeMap[a.vibe]).forEach(([k,v]) => scores[k] += v);

    return Object.entries(scores).sort((a,b) => b[1]-a[1])[0][0];
}

// ── Render Mood Board ──────────────────────────────────────────────
function renderMoodBoard(key) {
    const mb = moodBoards[key];

    document.getElementById('moodTitle').textContent = mb.name;
    document.getElementById('moodSubtitle').textContent = mb.subtitle;

    // Palette
    const palette = document.getElementById('moodPalette');
    palette.innerHTML = mb.colors.map(c =>
        `<div class="mood-swatch" style="background:${c.hex}" title="${c.name}">
            <span class="mood-swatch-hex">${c.hex}</span>
        </div>`
    ).join('');

    // Fonts
    const fonts = document.getElementById('moodFonts');
    fonts.innerHTML = mb.fonts.map(f =>
        `<div class="mood-font-pair">
            <span class="mood-font-role">${f.role}</span>
            <span class="mood-font-name">${f.name}</span>
            <span class="mood-font-sample">${f.sample}</span>
        </div>`
    ).join('');

    // Keywords
    const kw = document.getElementById('moodKeywords');
    kw.innerHTML = mb.keywords.map(k => `<span class="mood-keyword">${k}</span>`).join('');

    // Style note
    document.getElementById('moodStyleNote').textContent = mb.styleNote;

    // Direction
    document.getElementById('moodDirection').textContent = mb.direction;
    document.getElementById('moodPhoto').textContent = mb.photography;
    document.getElementById('moodPattern').textContent = mb.pattern;

    // Show board
    const board = document.getElementById('moodBoard');
    board.classList.add('visible');
    board.scrollIntoView({ behavior:'smooth', block:'start' });
}

// ── Step navigation ────────────────────────────────────────────────
let currentStep = 1;
const totalSteps = 5;

function goToStep(n) {
    document.querySelectorAll('.q-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${n}`).classList.add('active');
    currentStep = n;

    const pct = (n / totalSteps) * 100;
    document.getElementById('qProgressFill').style.width = pct + '%';
    document.getElementById('qProgressText').textContent = `Question ${n} of ${totalSteps}`;

    window.scrollTo({ top: document.querySelector('.questionnaire-section').offsetTop - 100, behavior:'smooth' });
}

// Single-select helper
function bindSingle(containerId, answerKey, nextBtn) {
    document.getElementById(containerId).querySelectorAll('.q-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.getElementById(containerId).querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            answers[answerKey] = opt.dataset.value;
            document.getElementById(nextBtn).disabled = false;
        });
    });
}

// Multi-select helper
function bindMulti(containerId, nextBtn) {
    document.getElementById(containerId).querySelectorAll('.q-option').forEach(opt => {
        opt.addEventListener('click', () => {
            opt.classList.toggle('selected');
            const selected = [...document.getElementById(containerId).querySelectorAll('.q-option.selected')].map(o => o.dataset.value);
            answers.personality = selected;
            document.getElementById(nextBtn).disabled = selected.length === 0;
        });
    });
}

// Wire up steps
bindSingle('s1options', 'industry', 'next1');
bindMulti('s2options', 'next2');
bindSingle('s3options', 'color', 'next3');
bindSingle('s4options', 'audience', 'next4');
bindSingle('s5options', 'vibe', 'generate');

document.getElementById('next1').addEventListener('click', () => goToStep(2));
document.getElementById('next2').addEventListener('click', () => goToStep(3));
document.getElementById('next3').addEventListener('click', () => goToStep(4));
document.getElementById('next4').addEventListener('click', () => goToStep(5));

document.getElementById('back2').addEventListener('click', () => goToStep(1));
document.getElementById('back3').addEventListener('click', () => goToStep(2));
document.getElementById('back4').addEventListener('click', () => goToStep(3));
document.getElementById('back5').addEventListener('click', () => goToStep(4));

document.getElementById('generate').addEventListener('click', () => {
    if (!answers.vibe) return;

    // Hide quiz
    document.querySelectorAll('.q-step').forEach(s => s.style.display = 'none');
    document.getElementById('qProgress').style.display = 'none';

    const key = determineMoodBoard(answers);
    renderMoodBoard(key);
});

document.getElementById('restartQuiz').addEventListener('click', () => {
    // Reset answers
    answers.industry = null; answers.personality = []; answers.color = null;
    answers.audience = null; answers.vibe = null;

    // Hide mood board
    const board = document.getElementById('moodBoard');
    board.classList.remove('visible');
    board.style.display = 'none';
    setTimeout(() => { board.style.display = ''; }, 50);

    // Reset step UI
    document.querySelectorAll('.q-step').forEach(s => { s.style.display = ''; s.classList.remove('active'); });
    document.querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
    document.querySelectorAll('[id^=next]').forEach(b => b.disabled = true);
    document.getElementById('generate').disabled = true;

    document.getElementById('qProgress').style.display = '';
    goToStep(1);
});
