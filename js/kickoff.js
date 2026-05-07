// ================================
// WEBSMITH — Project Kickoff Quiz
// ================================

const state = { step: 0, type: null, steps: [], answers: {} };

// ── Vibe definitions ─────────────────────────────────────────────
const VIBES = {
    restaurant: [
        { name:'Bold & colorful',    desc:'High energy, vibrant, loud and proud',       colors:['#FF006E','#FB5607','#FFBE0B','#0D0D0D'] },
        { name:'Clean & minimal',    desc:'Airy, lots of white space, understated',      colors:['#FAFAFA','#E8E8E8','#1C1C1E','#C4956A'] },
        { name:'Warm & rustic',      desc:'Earthy tones, handcrafted, inviting',         colors:['#F5E6D3','#C4956A','#8B7355','#4A7C59'] },
        { name:'Dark & modern',      desc:'Moody, dramatic, sleek and sophisticated',    colors:['#0A0E1A','#1A1F35','#B8FF57','#FFFFFF'] },
        { name:'Elegant & upscale',  desc:'Fine dining energy, refined, luxurious',      colors:['#F9F6F2','#D4AF37','#2D2438','#1C1C1E'] },
    ],
    portfolio: [
        { name:'Bold & creative',    desc:'Strong personality, experimental, standout', colors:['#111111','#B8FF57','#FF6B35','#E8E8E8'] },
        { name:'Clean & minimal',    desc:'Let the work speak, quiet confidence',        colors:['#FAFAFA','#E8E8E8','#1C1C1E','#8E8E93'] },
        { name:'Dark & moody',       desc:'Immersive, dramatic, visually striking',      colors:['#0A0A0A','#1A1A2E','#E94560','#FFFFFF'] },
        { name:'Warm & personal',    desc:'Approachable, human, storytelling-forward',   colors:['#F5E6D3','#C4956A','#4A7C59','#1C1208'] },
        { name:'Luxury & premium',   desc:'Editorial, restrained, aspirational',         colors:['#F9F6F2','#D4AF37','#1C1C1E','#B8A9C9'] },
        { name:'Fun & playful',      desc:'Energetic, colourful, joyful and bouncy',     colors:['#FF006E','#FFBE0B','#3A86FF','#FB5607'] },
    ],
    business: [
        { name:'Professional & trustworthy', desc:'Credible, clean, authority-driven',  colors:['#0A1628','#2E86AB','#F0F4F8','#D4A843'] },
        { name:'Bold & modern',      desc:'Confident, graphic, forward-thinking',        colors:['#111111','#B8FF57','#FF6B35','#E8E8E8'] },
        { name:'Clean & minimal',    desc:'Friction-free, clear, Apple-like clarity',    colors:['#FAFAFA','#E8E8E8','#1C1C1E','#8E8E93'] },
        { name:'Warm & approachable',desc:'Human, friendly, community-focused',          colors:['#F5E6D3','#C4956A','#4A7C59','#1C1208'] },
        { name:'Premium & luxury',   desc:'High-end, selective clientele, refined',      colors:['#F9F6F2','#D4AF37','#2D2438','#1C1C1E'] },
    ],
    ecommerce: [
        { name:'Bold & colorful',    desc:'Eye-catching, energetic, scroll-stopping',    colors:['#FF006E','#FB5607','#FFBE0B','#0D0D0D'] },
        { name:'Clean & minimal',    desc:'Product-first, distraction-free, elegant',    colors:['#FAFAFA','#E8E8E8','#1C1C1E','#C4956A'] },
        { name:'Dark & sleek',       desc:'Premium feel, night-mode, editorial',         colors:['#0A0E1A','#1A1F35','#B8FF57','#FFFFFF'] },
        { name:'Warm & inviting',    desc:'Handmade feel, personal brand, earthy',       colors:['#F5E6D3','#C4956A','#8B7355','#4A7C59'] },
        { name:'Luxury & premium',   desc:'High price point, aspirational, minimal',     colors:['#F9F6F2','#D4AF37','#1C1C1E','#B8A9C9'] },
        { name:'Fun & quirky',       desc:'Playful, Gen-Z energy, colourful and bold',   colors:['#FF006E','#FFBE0B','#3A86FF','#FB5607'] },
    ],
};

// ── Feature lists ─────────────────────────────────────────────────
const FEATURES = {
    restaurant: [
        { icon:'fa-utensils',       label:'Menu page' },
        { icon:'fa-shopping-bag',   label:'Online ordering' },
        { icon:'fa-calendar-check', label:'Reservation/booking' },
        { icon:'fa-map-marker-alt', label:'Location & hours' },
        { icon:'fa-images',         label:'Photo gallery' },
        { icon:'fa-book-open',      label:'About/story page' },
        { icon:'fa-truck',          label:'Catering info' },
        { icon:'fa-star',           label:'Reviews section' },
    ],
    portfolio: [
        { icon:'fa-th',             label:'Portfolio/gallery' },
        { icon:'fa-user',           label:'About/bio page' },
        { icon:'fa-concierge-bell', label:'Services page' },
        { icon:'fa-quote-left',     label:'Testimonials' },
        { icon:'fa-pen-nib',        label:'Blog' },
        { icon:'fa-envelope',       label:'Contact form' },
        { icon:'fa-calendar',       label:'Booking/calendar' },
        { icon:'fa-file-download',  label:'Downloadable press kit' },
    ],
    business: [
        { icon:'fa-home',           label:'Home page' },
        { icon:'fa-users',          label:'About/team page' },
        { icon:'fa-cogs',           label:'Services page' },
        { icon:'fa-briefcase',      label:'Case studies' },
        { icon:'fa-quote-left',     label:'Testimonials' },
        { icon:'fa-pen-nib',        label:'Blog' },
        { icon:'fa-envelope',       label:'Contact form' },
        { icon:'fa-calendar',       label:'Booking/consultation' },
    ],
    ecommerce: [
        { icon:'fa-th-large',       label:'Product catalog' },
        { icon:'fa-shopping-cart',  label:'Shopping cart' },
        { icon:'fa-lock',           label:'Secure checkout' },
        { icon:'fa-boxes',          label:'Inventory management' },
        { icon:'fa-user-circle',    label:'Customer accounts' },
        { icon:'fa-tag',            label:'Discount codes' },
        { icon:'fa-shipping-fast',  label:'Shipping calculator' },
        { icon:'fa-star',           label:'Reviews & ratings' },
    ],
};

// ── Question steps per type ───────────────────────────────────────
function buildSteps(type) {
    const typeLabels = {
        restaurant: { name:'Restaurant/Cafe', nameQ:'your business', refQ:'2 restaurant sites' },
        portfolio:  { name:'Portfolio/Creator', nameQ:'you', refQ:'2 portfolio sites' },
        business:   { name:'Business/Service', nameQ:'your business', refQ:'2 business sites' },
        ecommerce:  { name:'E-commerce/Store', nameQ:'your store', refQ:'2 online stores' },
    };
    const tl = typeLabels[type];

    const steps = [
        // Step 1: About
        {
            id: 'about',
            label: `${tl.name} — About`,
            title: `Tell me about ${tl.nameQ}`,
            hint: 'A few quick details so I can understand what you\'re building.',
            type: 'about',
        },
        // Step 2: Existing website
        {
            id: 'existing',
            label: `${tl.name} — Current site`,
            title: 'Do you have a website already?',
            hint: 'If yes, drop the link and tell me what you\'d like to improve.',
            type: 'existing',
        },
        // Step 3: Features
        {
            id: 'features',
            label: `${tl.name} — Features`,
            title: 'What do you need on your site?',
            hint: 'Check everything that applies — you can always add more later.',
            type: 'features',
            multi: true,
        },
    ];

    // E-commerce only: product count
    if (type === 'ecommerce') {
        steps.push({
            id: 'products',
            label: 'E-commerce — Products',
            title: 'How many products are you selling?',
            hint: 'This helps me plan the right catalog and filtering system.',
            type: 'single-choice',
            key: 'products',
            options: [
                { icon:'fa-box',        title:'1 – 10',      sub:'Small collection or single product' },
                { icon:'fa-boxes',      title:'10 – 50',     sub:'Mid-size catalog' },
                { icon:'fa-warehouse',  title:'50+',         sub:'Large inventory' },
                { icon:'fa-question',   title:'Not sure yet',sub:'We can figure it out together' },
            ],
        });
    }

    steps.push(
        // Vibe
        {
            id: 'vibe',
            label: `${tl.name} — Visual style`,
            title: 'What\'s your visual vibe?',
            hint: 'Pick the direction that feels most like your brand.',
            type: 'vibe',
        },
        // References
        {
            id: 'references',
            label: `${tl.name} — Inspiration`,
            title: `Share ${tl.refQ} you love`,
            hint: 'Paste links below and tell me what you like about each one.',
            type: 'references',
        },
        // Brand
        {
            id: 'brand',
            label: `${tl.name} — Brand`,
            title: 'Tell me about your brand',
            hint: 'Describe your colors, share a logo, or paste a hex code. If you have nothing yet, just say so.',
            type: 'brand',
        },
        // Content readiness
        {
            id: 'content',
            label: `${tl.name} — Content`,
            title: 'How ready is your content?',
            hint: 'Text, photos, logos — this affects your timeline.',
            type: 'single-choice',
            key: 'content',
            options: [
                { icon:'fa-check-circle',    title:'All ready',    sub:'I have everything you need' },
                { icon:'fa-adjust',          title:'Some ready',   sub:'I have bits but need help filling gaps' },
                { icon:'fa-magic',           title:'Need help',    sub:'I\'ll need guidance on what to prepare' },
            ],
        },
        // Deadline
        {
            id: 'deadline',
            label: `${tl.name} — Timeline`,
            title: 'What\'s your launch deadline?',
            hint: 'No pressure — this just helps me plan.',
            type: 'single-choice',
            key: 'deadline',
            options: [
                { icon:'fa-fire',        title:'ASAP',         sub:'I needed this yesterday' },
                { icon:'fa-calendar',    title:'2 – 4 weeks',  sub:'I have a firm date in mind' },
                { icon:'fa-leaf',        title:'Flexible',     sub:'Quality over speed' },
            ],
        },
    );

    return steps;
}

// Universal goal step
const GOAL_STEP = {
    id: 'goal',
    label: 'Almost done',
    title: 'What\'s the #1 goal of your website?',
    hint: 'This shapes every design decision — from layout to call-to-action placement.',
    type: 'goal',
    options: [
        { icon:'fa-user-plus',      title:'Get more customers',     sub:'Drive inquiries, bookings, or foot traffic' },
        { icon:'fa-briefcase',      title:'Showcase my work',       sub:'Build a professional portfolio online' },
        { icon:'fa-shopping-cart',  title:'Sell products',          sub:'Drive online revenue' },
        { icon:'fa-handshake',      title:'Build credibility',      sub:'Look established and trustworthy' },
        { icon:'fa-info-circle',    title:'Share information',      sub:'Menus, hours, events, updates' },
        { icon:'fa-lightbulb',      title:'Something else',         sub:'I\'ll explain in the notes' },
    ],
};

// ── Render helpers ────────────────────────────────────────────────
function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
}

function renderHeader(step) {
    return `
        <span class="ko-q-label">${step.label}</span>
        <h2 class="ko-q-title">${step.title}</h2>
        <p class="ko-q-hint">${step.hint}</p>
    `;
}

function renderAbout(type) {
    const saved = state.answers.about || {};
    const placeholders = {
        restaurant: { name:'e.g. Haven Cafe', desc:'e.g. Specialty coffee cafe in Portland serving single-origin espresso and handmade pastries' },
        portfolio:  { name:'e.g. Jordan Lee', desc:'e.g. Freelance photographer specialising in lifestyle and brand photography' },
        business:   { name:'e.g. Apex Consulting', desc:'e.g. Business consulting firm helping SMEs scale their operations' },
        ecommerce:  { name:'e.g. The Candle Co.', desc:'e.g. Hand-poured soy candles made in small batches with natural fragrances' },
    };
    const ph = placeholders[type];
    return `
        <div class="ko-inputs">
            <div class="ko-input-group">
                <label class="ko-input-label"><span class="num">1.</span> Name</label>
                <input class="ko-input" id="aboutName" type="text" placeholder="${ph.name}" value="${saved.name||''}">
            </div>
            <div class="ko-input-group">
                <label class="ko-input-label"><span class="num">2.</span> What do you do / what do you sell?</label>
                <textarea class="ko-textarea" id="aboutDesc" placeholder="${ph.desc}" rows="3">${saved.desc||''}</textarea>
            </div>
        </div>
    `;
}

function renderExisting() {
    const saved = state.answers.existing || {};
    return `
        <div class="ko-inputs">
            <div class="ko-input-group">
                <label class="ko-input-label">Do you currently have a website?</label>
                <div class="ko-yes-no">
                    <button class="ko-yn-btn ${saved.hasWebsite==='yes'?'active':''}" data-yn="yes">Yes</button>
                    <button class="ko-yn-btn ${saved.hasWebsite==='no'?'active':''}" data-yn="no">No</button>
                </div>
            </div>
            <div class="ko-conditional ${saved.hasWebsite==='yes'?'show':''}" id="existingDetails">
                <div class="ko-input-group">
                    <label class="ko-input-label">Current website URL</label>
                    <div class="ko-url-wrap">
                        <i class="fas fa-link"></i>
                        <input class="ko-input" id="existingUrl" type="url" placeholder="https://yoursite.com" value="${saved.url||''}">
                    </div>
                </div>
                <div class="ko-input-group">
                    <label class="ko-input-label">What would you like to improve?</label>
                    <textarea class="ko-textarea" id="existingImprove" placeholder="e.g. Looks outdated, doesn't work on mobile, hard to update..." rows="3">${saved.improve||''}</textarea>
                </div>
            </div>
        </div>
    `;
}

function renderFeatures(type) {
    const saved = state.answers.features || [];
    const list = FEATURES[type] || [];
    return `
        <div class="ko-feature-grid">
            ${list.map(f => `
                <div class="ko-feature-card ${saved.includes(f.label)?'selected':''}" data-feat="${f.label}">
                    <i class="fas ${f.icon}"></i>
                    <span>${f.label}</span>
                    <span class="ko-feature-tick"><i class="fas fa-check"></i></span>
                </div>
            `).join('')}
        </div>
        <input class="ko-input" id="featOther" type="text" placeholder="Other: anything else you need?" style="margin-top:1rem;" value="${state.answers.featOther||''}">
        <p class="ko-multi-hint">Select all that apply</p>
    `;
}

function renderVibe(type) {
    const saved = state.answers.vibe || '';
    const list  = VIBES[type] || [];
    return `
        <div class="ko-vibe-grid">
            ${list.map(v => `
                <div class="ko-vibe-card ${saved===v.name?'selected':''}" data-vibe="${v.name}">
                    <div class="ko-vibe-swatches">
                        ${v.colors.map(c => `<div class="ko-vibe-swatch" style="background:${c}"></div>`).join('')}
                    </div>
                    <div class="ko-vibe-text">
                        <span class="ko-vibe-name">${v.name}</span>
                        <span class="ko-vibe-desc-text">${v.desc}</span>
                    </div>
                    <div class="ko-vibe-sel-dot"></div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderReferences() {
    const saved = state.answers.references || {};
    return `
        <div class="ko-ref-inputs ko-inputs">
            <div class="ko-input-group">
                <label class="ko-input-label"><span class="num">1.</span> First reference</label>
                <div class="ko-url-wrap">
                    <i class="fas fa-link"></i>
                    <input class="ko-input" id="ref1url" type="url" placeholder="https://..." value="${saved.url1||''}">
                </div>
                <input class="ko-input" id="ref1note" type="text" placeholder="What do you like about it?" style="margin-top:0.5rem;" value="${saved.note1||''}">
            </div>
            <div class="ko-input-group">
                <label class="ko-input-label"><span class="num">2.</span> Second reference</label>
                <div class="ko-url-wrap">
                    <i class="fas fa-link"></i>
                    <input class="ko-input" id="ref2url" type="url" placeholder="https://..." value="${saved.url2||''}">
                </div>
                <input class="ko-input" id="ref2note" type="text" placeholder="What do you like about it?" style="margin-top:0.5rem;" value="${saved.note2||''}">
            </div>
        </div>
    `;
}

function renderBrand() {
    const saved = state.answers.brand || '';
    return `
        <div class="ko-inputs">
            <div class="ko-input-group">
                <label class="ko-input-label">Colors, logo, or style notes</label>
                <textarea class="ko-textarea" id="brandDesc" placeholder="e.g. My logo is navy and gold. I like the colours from Aesop's site. No logo yet but I want something minimal." rows="5">${saved}</textarea>
                <p class="ko-input-sub">No logo? No problem — just describe your ideal direction or paste a hex code.</p>
            </div>
        </div>
    `;
}

function renderSingleChoice(step) {
    const saved = state.answers[step.key] || '';
    return `
        <div class="ko-btn-group">
            ${step.options.map(o => `
                <button class="ko-opt-btn ${saved===o.title?'selected':''}" data-val="${o.title}">
                    <i class="fas ${o.icon}"></i>
                    <strong>${o.title}</strong>
                    <span>${o.sub}</span>
                </button>
            `).join('')}
        </div>
    `;
}

function renderGoal() {
    const saved = state.answers.goal || '';
    return `
        <div class="ko-goal-grid">
            ${GOAL_STEP.options.map(o => `
                <div class="ko-goal-card ${saved===o.title?'selected':''}" data-goal="${o.title}">
                    <div class="ko-goal-icon"><i class="fas ${o.icon}"></i></div>
                    <div>
                        <div class="ko-goal-title">${o.title}</div>
                        <div class="ko-goal-sub">${o.sub}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ── Estimate calculation ──────────────────────────────────────────
function calculateEstimate() {
    const a    = state.answers;
    const type = state.type;
    let score  = 0;
    const reasons = [];

    // Base score by type
    const typeScore = { restaurant:3, portfolio:2, business:3, ecommerce:7 };
    score += typeScore[type] || 2;

    // Features
    const features = a.features || [];
    const highValueFeatures = [
        'Online ordering','Reservation/booking','Shopping cart',
        'Secure checkout','Inventory management','Customer accounts',
        'Booking/calendar','Blog','Case studies'
    ];
    score += Math.floor(features.length * 0.6);
    const premiumCount = features.filter(f => highValueFeatures.includes(f)).length;
    if (premiumCount >= 2) { score += 3; reasons.push('Advanced features required'); }
    if (features.length >= 6) reasons.push(`${features.length} pages/features selected`);

    // Product volume (e-commerce)
    if (a.products === '10 – 50') { score += 2; reasons.push('Mid-size product catalog'); }
    if (a.products === '50+')     { score += 4; reasons.push('Large product inventory (50+)'); }

    // Content readiness adds complexity
    if (a.content === 'Need help') { score += 1; reasons.push('Content creation guidance needed'); }

    // Deadline
    if (a.deadline === 'ASAP') reasons.push('Rush turnaround requested');

    // Type-specific reasons
    if (type === 'ecommerce')  reasons.unshift('E-commerce store with checkout');
    if (type === 'business')   reasons.unshift('Multi-page business site');
    if (type === 'restaurant') reasons.unshift('Restaurant/cafe website');
    if (type === 'portfolio')  reasons.unshift('Portfolio/personal site');

    // Determine tier
    let tier, minPrice, maxPrice, tierClass, icon, tagline;
    if (score <= 5) {
        tier = 'Starter'; minPrice = 200; maxPrice = 450;
        tierClass = 'est-starter'; icon = 'fa-seedling';
        tagline = 'Perfect for a clean, simple presence online.';
    } else if (score <= 12) {
        tier = 'Standard'; minPrice = 500; maxPrice = 1400;
        tierClass = 'est-standard'; icon = 'fa-bolt';
        tagline = 'The most popular package — full custom site with everything you need.';
    } else {
        tier = 'Premium'; minPrice = 1500; maxPrice = null;
        tierClass = 'est-premium'; icon = 'fa-crown';
        tagline = 'A fully custom build with advanced features, animations, and e-commerce.';
    }

    return { tier, minPrice, maxPrice, tierClass, icon, tagline, score, reasons: reasons.slice(0,4) };
}

function renderEstimate() {
    const est = calculateEstimate();
    const price = est.maxPrice
        ? `$${est.minPrice.toLocaleString()} – $${est.maxPrice.toLocaleString()}`
        : `$${est.minPrice.toLocaleString()}+`;

    const tiers = [
        { name:'Starter',  range:'$200 – $450',   desc:'1–3 pages',      active: est.tier==='Starter'  },
        { name:'Standard', range:'$500 – $1,400',  desc:'4–8 pages',      active: est.tier==='Standard' },
        { name:'Premium',  range:'$1,500+',         desc:'Full custom',    active: est.tier==='Premium'  },
    ];

    return `
        <span class="ko-q-label">Your estimate</span>
        <h2 class="ko-q-title">Here's where you land</h2>
        <p class="ko-q-hint">Based on your answers, here's the approximate investment for your project. This is a guide — your final quote comes after our discovery call.</p>

        <div class="est-hero ${est.tierClass}">
            <div class="est-hero-left">
                <div class="est-badge"><i class="fas ${est.icon}"></i> ${est.tier} package</div>
                <div class="est-price">${price}</div>
                <p class="est-tagline">${est.tagline}</p>
                <div class="est-reasons">
                    ${est.reasons.map(r => `<span class="est-reason"><i class="fas fa-check"></i> ${r}</span>`).join('')}
                </div>
            </div>
            <div class="est-hero-right">
                <div class="est-tier-stack">
                    ${tiers.map(t => `
                        <div class="est-tier-row ${t.active ? 'active' : ''}">
                            <div class="est-tier-dot ${t.active ? 'on' : ''}"></div>
                            <div class="est-tier-info">
                                <strong>${t.name}</strong>
                                <span>${t.desc}</span>
                            </div>
                            <span class="est-tier-range">${t.range}</span>
                            ${t.active ? '<span class="est-you-badge">You</span>' : ''}
                        </div>
                    `).join('')}
                </div>
                <p class="est-note"><i class="fas fa-info-circle"></i> +$50/year for domain & maintenance after launch</p>
            </div>
        </div>

        <div class="ko-nav-row">
            <button class="ko-next-btn" id="koNext">
                Looks good — submit <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    `;
}

// ── Main render ───────────────────────────────────────────────────
function totalSteps() {
    if (!state.type) return 1;
    return 1 + state.steps.length + 2; // type + branch + goal + estimate
}

function updateProgress() {
    const total  = totalSteps();
    const current = state.step + 1;
    const pct    = Math.round((state.step / (total - 1)) * 100);

    document.getElementById('koPct').textContent = pct + '%';
    document.getElementById('koBarFill').style.width = pct + '%';
    document.getElementById('koStepLabel').textContent = `Step ${current} of ${total}`;

    // Dots
    const dotsEl = document.getElementById('koDots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
        const d = document.createElement('div');
        d.className = 'ko-dot' + (i < state.step ? ' done' : i === state.step ? ' active' : '');
        dotsEl.appendChild(d);
    }

    // Back button
    const back = document.getElementById('koBack');
    back.style.visibility = state.step > 0 ? 'visible' : 'hidden';
}

function renderStep() {
    const area = document.getElementById('koQuestionArea');
    area.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'ko-slide-in';

    // Step 0: type selection
    if (state.step === 0) {
        wrap.innerHTML = `
            ${renderHeader({ label:'Question 1', title:'What type of website do you need?', hint:'Choose the category that best describes your project. The questions that follow will be tailored to your answer.' })}
            <div class="ko-type-grid">
                ${[
                    { type:'restaurant', emoji:'🍽️', name:'Restaurant / Cafe', desc:'Food business, coffee shop, catering, bakery' },
                    { type:'portfolio',  emoji:'👤', name:'Personal / Portfolio', desc:'Creator, freelancer, photographer, influencer' },
                    { type:'business',   emoji:'🏢', name:'Business / Service', desc:'Agency, consultant, professional service' },
                    { type:'ecommerce',  emoji:'🛍️', name:'E-commerce / Store', desc:'Online shop, product business, marketplace' },
                ].map(t => `
                    <div class="ko-type-card ${state.type===t.type?'selected':''}" data-type="${t.type}">
                        <div class="ko-type-check"><i class="fas fa-check"></i></div>
                        <span class="ko-type-emoji">${t.emoji}</span>
                        <div class="ko-type-name">${t.name}</div>
                        <div class="ko-type-desc">${t.desc}</div>
                    </div>
                `).join('')}
            </div>
        `;
        area.appendChild(wrap);
        bindTypeCards();
        updateProgress();
        return;
    }

    // Goal step
    const goalStepIndex     = 1 + state.steps.length;
    const estimateStepIndex = goalStepIndex + 1;

    // Estimate reveal step
    if (state.step === estimateStepIndex) {
        wrap.innerHTML = renderEstimate();
        area.appendChild(wrap);
        document.getElementById('koNext').addEventListener('click', showSuccess);
        updateProgress();
        return;
    }

    if (state.step === goalStepIndex) {
        wrap.innerHTML = `
            ${renderHeader(GOAL_STEP)}
            ${renderGoal()}
            <div class="ko-nav-row">
                <button class="ko-next-btn" id="koNext" ${state.answers.goal ? '' : 'disabled'}>
                    Submit <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;
        area.appendChild(wrap);
        bindGoalCards();
        document.getElementById('koNext').addEventListener('click', showSuccess);
        updateProgress();
        return;
    }

    // Branch steps
    const branchIdx = state.step - 1;
    const step = state.steps[branchIdx];
    let content = '';

    if (step.type === 'about')         content = renderAbout(state.type);
    else if (step.type === 'existing') content = renderExisting();
    else if (step.type === 'features') content = renderFeatures(state.type);
    else if (step.type === 'vibe')     content = renderVibe(state.type);
    else if (step.type === 'references') content = renderReferences();
    else if (step.type === 'brand')    content = renderBrand();
    else if (step.type === 'single-choice') content = renderSingleChoice(step);

    const isRequired = ['vibe'].includes(step.type) ||
        (['single-choice'].includes(step.type) && state.answers[step.key]);
    const canNext = !['vibe'].includes(step.type) || !!state.answers.vibe;

    wrap.innerHTML = `
        ${renderHeader(step)}
        ${content}
        <div class="ko-nav-row">
            <button class="ko-next-btn" id="koNext" ${(step.type==='vibe' && !state.answers.vibe)?'disabled':''}>
                Continue <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;

    area.appendChild(wrap);

    // Bind step-specific events
    if (step.type === 'existing')       bindExisting();
    if (step.type === 'features')       bindFeatures();
    if (step.type === 'vibe')           bindVibe();
    if (step.type === 'single-choice')  bindSingleChoice(step);

    document.getElementById('koNext').addEventListener('click', () => {
        saveStep(step);
        advance();
    });

    updateProgress();
}

// ── Bind events ───────────────────────────────────────────────────
function bindTypeCards() {
    document.querySelectorAll('.ko-type-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.ko-type-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.type = card.dataset.type;
            state.steps = buildSteps(state.type);

            setTimeout(() => advance(), 350);
        });
    });
}

function bindExisting() {
    document.querySelectorAll('.ko-yn-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.ko-yn-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const details = document.getElementById('existingDetails');
            if (btn.dataset.yn === 'yes') details.classList.add('show');
            else details.classList.remove('show');
        });
    });
}

function bindFeatures() {
    document.querySelectorAll('.ko-feature-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('selected');
            const sel = [...document.querySelectorAll('.ko-feature-card.selected')].map(c => c.dataset.feat);
            state.answers.features = sel;
        });
    });
}

function bindVibe() {
    document.querySelectorAll('.ko-vibe-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.ko-vibe-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.answers.vibe = card.dataset.vibe;
            const btn = document.getElementById('koNext');
            if (btn) btn.disabled = false;
        });
    });
}

function bindSingleChoice(step) {
    document.querySelectorAll('.ko-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.ko-opt-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.answers[step.key] = btn.dataset.val;
            setTimeout(() => advance(step), 300);
        });
    });
}

function bindGoalCards() {
    document.querySelectorAll('.ko-goal-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.ko-goal-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.answers.goal = card.dataset.goal;
            const btn = document.getElementById('koNext');
            if (btn) btn.disabled = false;
        });
    });
}

// ── Save step data ────────────────────────────────────────────────
function saveStep(step) {
    if (step.type === 'about') {
        state.answers.about = {
            name:    document.getElementById('aboutName')?.value || '',
            desc:    document.getElementById('aboutDesc')?.value || '',
        };
    }
    if (step.type === 'existing') {
        const yn = document.querySelector('.ko-yn-btn.active')?.dataset.yn || 'no';
        state.answers.existing = {
            hasWebsite: yn,
            url:     document.getElementById('existingUrl')?.value || '',
            improve: document.getElementById('existingImprove')?.value || '',
        };
    }
    if (step.type === 'features') {
        state.answers.features = [...document.querySelectorAll('.ko-feature-card.selected')].map(c => c.dataset.feat);
        state.answers.featOther = document.getElementById('featOther')?.value || '';
    }
    if (step.type === 'references') {
        state.answers.references = {
            url1:  document.getElementById('ref1url')?.value  || '',
            note1: document.getElementById('ref1note')?.value || '',
            url2:  document.getElementById('ref2url')?.value  || '',
            note2: document.getElementById('ref2note')?.value || '',
        };
    }
    if (step.type === 'brand') {
        state.answers.brand = document.getElementById('brandDesc')?.value || '';
    }
}

// ── Navigation ────────────────────────────────────────────────────
function advance(skipSave) {
    state.step++;
    renderStep();
    scrollToQuiz();
}

function goBack() {
    if (state.step > 0) {
        state.step--;
        renderStep();
        scrollToQuiz();
    }
}

function scrollToQuiz() {
    const el = document.querySelector('.ko-section');
    if (el) window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
}

// ── Submit to backend ─────────────────────────────────────────────
async function submitToBackend() {
    const est = calculateEstimate();
    const price = est.maxPrice
        ? `$${est.minPrice.toLocaleString()} – $${est.maxPrice.toLocaleString()}`
        : `$${est.minPrice.toLocaleString()}+`;

    const res = await fetch('/api/kickoff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...state.answers,
            type: state.type,
            estimate: { tier: est.tier, price }
        })
    });

    if (!res.ok) {
        const text = await res.text();
        console.error('Kickoff submit error:', res.status, text);
    }
}

// ── Success screen ────────────────────────────────────────────────
async function showSuccess() {
    await submitToBackend();
    const area = document.getElementById('koQuestionArea');
    document.getElementById('koProgress').style.opacity = '0';
    document.getElementById('koProgress').style.pointerEvents = 'none';

    const typeNames = { restaurant:'Restaurant/Cafe', portfolio:'Portfolio/Creator', business:'Business/Service', ecommerce:'E-commerce/Store' };
    const rows = [
        { k:'Type',     v: typeNames[state.type] || state.type },
        { k:'Name',     v: state.answers.about?.name || '—' },
        { k:'Features', v: (state.answers.features || []).slice(0,3).join(', ') + ((state.answers.features||[]).length>3?' +more':'') || '—' },
        { k:'Vibe',     v: state.answers.vibe || '—' },
        { k:'Deadline', v: state.answers.deadline || '—' },
        { k:'Goal',     v: state.answers.goal || '—' },
    ].filter(r => r.v && r.v !== '—');

    area.innerHTML = `
        <div class="ko-success">
            <div class="ko-success-ring">⚒</div>
            <h2>You're all set,<br><span>${state.answers.about?.name || 'let\'s build'}</span>!</h2>
            <p>I'll review your answers and put together a custom mood board within <strong>2–3 days</strong>. You'll approve the vibe before I start building anything.</p>
            <div class="ko-summary">
                <div class="ko-summary-head">Your submission</div>
                ${rows.map(r => `
                    <div class="ko-summary-row">
                        <span class="ko-summary-k">${r.k}</span>
                        <span class="ko-summary-v">${r.v}</span>
                    </div>
                `).join('')}
            </div>
            <div class="ko-success-actions">
                <button class="ko-restart-btn" id="koRestart"><i class="fas fa-redo"></i> Start over</button>
                <a href="contact.html" class="btn btn-primary">
                    <span>Get in touch directly</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;

    document.getElementById('koRestart')?.addEventListener('click', resetQuiz);
}

function resetQuiz() {
    Object.assign(state, { step:0, type:null, steps:[], answers:{} });
    document.getElementById('koProgress').style.opacity = '';
    document.getElementById('koProgress').style.pointerEvents = '';
    renderStep();
    scrollToQuiz();
}

// ── Back button ───────────────────────────────────────────────────
document.getElementById('koBack').addEventListener('click', goBack);

// ── Init ──────────────────────────────────────────────────────────
renderStep();
