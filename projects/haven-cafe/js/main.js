// ================================
// HAVEN CAFE — JAVASCRIPT
// ================================

// ---- PAGE LOADER ----
window.addEventListener('load', () => {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        setTimeout(() => loader.classList.add('hidden'), 600);
    }
});

// ---- NAVIGATION ----
const navbar  = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('active');
        navToggle.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});

// ---- SCROLL ANIMATIONS ----
const animObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            animObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => animObserver.observe(el));

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
    const target  = parseInt(el.dataset.count, 10);
    const suffix  = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function tick(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        const value    = Math.round(eased * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ---- TOAST NOTIFICATION ----
function showToast(message, icon = 'fa-check-circle') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 2800);
}

// ---- QUICK ADD BUTTON ----
document.addEventListener('click', e => {
    const btn = e.target.closest('.quick-add');
    if (!btn) return;

    const card = btn.closest('[class*="card"]');
    const name = card?.querySelector('h3')?.textContent?.trim() || 'Item';

    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.cssText = 'background:var(--accent);color:#fff;';

    showToast(`<strong>${name}</strong> added to your order`);

    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-plus"></i>';
        btn.style.cssText = '';
    }, 1600);
});

// ---- LIGHTBOX ----
(function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const imgEl     = lightbox.querySelector('.lightbox-img');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const closeBtn  = lightbox.querySelector('.lightbox-close');

    function open(src, alt) {
        imgEl.src = src.replace(/w=\d+/, 'w=1400');
        imgEl.alt = alt;
        if (captionEl) captionEl.textContent = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { imgEl.src = ''; }, 300);
    }

    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => open(img.src, img.alt));
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

// ---- MENU CATEGORY TABS ----
(function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(tab.dataset.target);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 148, behavior: 'smooth' });
            }
        });
    });

    const sectionIds = Array.from(tabs).map(t => t.dataset.target);
    window.addEventListener('scroll', () => {
        let current = sectionIds[0];
        sectionIds.forEach(id => {
            const el = document.getElementById(id);
            if (el && window.scrollY >= el.offsetTop - 200) current = id;
        });
        tabs.forEach(t => t.classList.toggle('active', t.dataset.target === current));
    }, { passive: true });
})();

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const name    = contactForm.querySelector('#name')?.value || 'there';
        const success = document.getElementById('formSuccess');
        if (success) {
            success.style.display = 'flex';
            success.innerHTML = `<i class="fas fa-check-circle"></i> Thanks, ${name}! We'll be in touch within one business day.`;
        }
        contactForm.reset();
        setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    });
}

// ---- HERO PARALLAX ----
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.35}px)`;
        }
    }, { passive: true });
}

// ---- NEWSLETTER FORM ----
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        showToast('You\'re on the list! ☕ See you soon.');
        if (input) input.value = '';
    });
}
