// ================================
// WEBSMITH — Main JS
// ================================

// ── Custom Cursor ──────────────────────────────────────────────────
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
});

function animateFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    if (cursorFollower) {
        cursorFollower.style.left = fx + 'px';
        cursorFollower.style.top = fy + 'px';
    }
    requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .work-item, .q-option, .mood-swatch').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor?.classList.add('hover');
        cursorFollower?.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor?.classList.remove('hover');
        cursorFollower?.classList.remove('hover');
    });
});

// ── Mobile Nav ─────────────────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', open);
    navToggle.querySelectorAll('span')[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
    navToggle.querySelectorAll('span')[1].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
        navToggle?.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
});

// ── Active nav link by page ────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// ── Scroll Reveal ──────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Also animate legacy elements ──────────────────────────────────
const legacyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.service-card, .work-item, .process-step, .pricing-card').forEach(el => {
    if (!el.classList.contains('reveal')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = 'opacity 0.65s cubic-bezier(0.4,0,0.2,1), transform 0.65s cubic-bezier(0.4,0,0.2,1)';
        legacyObserver.observe(el);
    }
});

// ── Hero parallax ─────────────────────────────────────────────────
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const grid = document.querySelector('.grid-pattern');
    if (grid) grid.style.transform = `translateY(${scrolled * 0.25}px)`;
    document.querySelectorAll('.gradient-orb').forEach((orb, i) => {
        orb.style.transform = `translateY(${scrolled * (i % 2 === 0 ? 0.18 : 0.32)}px)`;
    });
}, { passive: true });

// ── Contact form ──────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = contactForm.querySelector('[type=submit]');
        const origHTML = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name:    contactForm.querySelector('[name=name]')?.value,
                    email:   contactForm.querySelector('[name=email]')?.value,
                    project: contactForm.querySelector('[name=project]')?.value,
                    budget:  contactForm.querySelector('[name=budget]')?.value,
                    message: contactForm.querySelector('[name=message]')?.value,
                })
            });
            const data = await res.json();
            if (data.success) {
                btn.innerHTML = '<span>Message sent!</span> <i class="fas fa-check"></i>';
                btn.style.cssText = 'background:var(--bg3);border-color:var(--accent);color:var(--accent)';
                contactForm.reset();
                setTimeout(() => { btn.innerHTML = origHTML; btn.style.cssText = ''; btn.disabled = false; }, 4000);
            } else {
                throw new Error(data.error || 'Failed');
            }
        } catch {
            btn.innerHTML = '<span>Error — try again</span> <i class="fas fa-exclamation"></i>';
            btn.style.cssText = 'background:var(--bg3);border-color:#ff6b6b;color:#ff6b6b';
            setTimeout(() => { btn.innerHTML = origHTML; btn.style.cssText = ''; btn.disabled = false; }, 3000);
        }
    });
}
