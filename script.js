// ===== NAVIGATION =====
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Show target page
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });
    // Close mobile nav
    document.getElementById('mobileNav').classList.remove('open');
}

// ===== INIT NAV LINKS =====
function initNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) navigateTo(page);
        });
    });

    // Hero buttons
    document.querySelectorAll('[data-scroll]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const page = btn.dataset.scroll;
            if (page) navigateTo(page);
        });
    });
}

// ===== HAMBURGER =====
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const nav = document.getElementById('mobileNav');
    if (btn && nav) {
        btn.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }
}

// ===== SCROLL TO TOP =====
function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    if (btn) {
        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.scrollY > 300);
        });
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initNavLinks();
    initHamburger();
    initScrollTop();

    // Handle hash on load
    const hash = window.location.hash.replace('#', '');
    const validPages = ['home', 'products', 'about', 'why', 'contact'];
    if (hash && validPages.includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
});