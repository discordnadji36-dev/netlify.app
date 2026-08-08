/* ============================================================
   GameBox — interactions
   ============================================================ */
(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* --------------------------------------------------------
       1. Particle background
       -------------------------------------------------------- */
    function createParticles() {
        if (prefersReducedMotion) return;
        const bg = document.getElementById('animatedBg');
        if (!bg) return;

        const COUNT = 50;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < COUNT; i++) {
            const p = document.createElement('span');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.animationDelay = Math.random() * 6 + 's';
            p.style.animationDuration = (Math.random() * 4 + 4) + 's';
            // subtle size variance
            const size = Math.random() * 3 + 2;
            p.style.width = p.style.height = size + 'px';
            fragment.appendChild(p);
        }
        bg.appendChild(fragment);
    }

    /* --------------------------------------------------------
       2. Navbar scrolled state (passive listener)
       -------------------------------------------------------- */
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* --------------------------------------------------------
       3. Mobile menu toggle
       -------------------------------------------------------- */
    function initMobileMenu() {
        const toggle = document.getElementById('mobileMenuToggle');
        const menu = document.getElementById('navMenu');
        if (!toggle || !menu) return;

        const icon = toggle.querySelector('i');

        const closeMenu = () => {
            menu.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            if (icon) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); }
        };

        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('active');
            toggle.setAttribute('aria-expanded', String(isOpen));
            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-times', isOpen);
            }
        });

        // close after navigating
        menu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    /* --------------------------------------------------------
       4. Reveal-on-scroll via IntersectionObserver
       -------------------------------------------------------- */
    function initReveal() {
        const items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        items.forEach(el => observer.observe(el));
    }

    /* --------------------------------------------------------
       5. Animated stat counters (trigger once when visible)
       -------------------------------------------------------- */
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length) return;

        const animate = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'), 10) || 0;
            if (prefersReducedMotion) {
                counter.textContent = target.toLocaleString();
                return;
            }
            const duration = 2000;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                // ease-out
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);
                counter.textContent = current.toLocaleString();
                if (progress < 1) requestAnimationFrame(step);
                else counter.textContent = target.toLocaleString();
            };
            requestAnimationFrame(step);
        };

        if (!('IntersectionObserver' in window)) {
            counters.forEach(animate);
            return;
        }

        const obs = new IntersectionObserver((entries, o) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate(entry.target);
                    o.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => obs.observe(c));
    }

    /* --------------------------------------------------------
       6. Smooth scroll for in-page anchors
       (CSS handles it via scroll-behavior, but keep for older browsers)
       -------------------------------------------------------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#' || href.length < 2) return;
                const target = document.querySelector(href);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
            });
        });
    }

    /* --------------------------------------------------------
       7. Ripple click effect on buttons
       -------------------------------------------------------- */
    function initRipple() {
        if (prefersReducedMotion) return;
        document.addEventListener('click', (e) => {
            const el = e.target.closest('.btn, .contact-btn, .social-link');
            if (!el) return;

            const rect = el.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            el.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    }

    /* --------------------------------------------------------
       8. Copy email to clipboard
       -------------------------------------------------------- */
    function initCopyEmail() {
        const emailEl = document.getElementById('emailAddress');
        if (!emailEl) return;

        emailEl.addEventListener('click', async function () {
            const email = this.textContent.trim();
            const original = this.textContent;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    // fallback
                    const ta = document.createElement('textarea');
                    ta.value = email;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                }
                this.textContent = '✓ Copied to clipboard!';
                this.style.color = 'var(--accent)';
            } catch (err) {
                this.textContent = 'Copy failed — please copy manually';
                this.style.color = '#ff6b6b';
            }

            setTimeout(() => {
                this.textContent = original;
                this.style.color = '';
            }, 2000);
        });
    }

    /* --------------------------------------------------------
       9. Footer year
       -------------------------------------------------------- */
    function initYear() {
        const y = document.getElementById('year');
        if (y) y.textContent = new Date().getFullYear();
    }

    /* --------------------------------------------------------
       Boot
       -------------------------------------------------------- */
    function init() {
        createParticles();
        initNavbar();
        initMobileMenu();
        initReveal();
        initCounters();
        initSmoothScroll();
        initRipple();
        initCopyEmail();
        initYear();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
