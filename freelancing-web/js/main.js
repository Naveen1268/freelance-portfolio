// Mobile nav toggle
(function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });
})();

// Offset smooth scroll for sticky header
(function () {
    var header = document.querySelector('.site-header');
    var links = document.querySelectorAll('a[href^="#"]');
    if (!header || !links.length) return;
    function scrollToId(id) {
        var el = document.querySelector(id);
        if (!el) return;
        var headerHeight = header.getBoundingClientRect().height;
        var y = el.getBoundingClientRect().top + window.pageYOffset - (headerHeight + 8);
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
    links.forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = a.getAttribute('href');
            if (!href || href === '#' || !href.startsWith('#')) return;
            var target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            scrollToId(href);
            var nav = document.getElementById('site-nav');
            var toggle = document.querySelector('.nav-toggle');
            if (nav && nav.classList.contains('open')) {
                nav.classList.remove('open');
                if (toggle) toggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
})();

// Basic client-side validation and toast
(function () {
    var form = document.getElementById('signup-form');
    if (!form) return;
    var fullName = document.getElementById('fullName');
    var email = document.getElementById('email');
    var password = document.getElementById('password');
    var confirmPassword = document.getElementById('confirmPassword');
    var toast = document.getElementById('toast');

    function setError(input, message) {
        var row = input.closest('.form-row');
        var err = row ? row.querySelector('.error') : null;
        if (err) err.textContent = message || '';
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validateEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;

        if (!fullName.value.trim()) { ok = false; setError(fullName, 'Please enter your name'); } else setError(fullName, '');
        if (!validateEmail(email.value)) { ok = false; setError(email, 'Enter a valid email'); } else setError(email, '');
        if ((password.value || '').length < 6) { ok = false; setError(password, 'At least 6 characters'); } else setError(password, '');
        if (confirmPassword.value !== password.value) { ok = false; setError(confirmPassword, 'Passwords do not match'); } else setError(confirmPassword, '');

        if (!ok) return;

        form.reset();
        if (toast) {
            toast.hidden = false;
            clearTimeout(window.__kv_toast);
            window.__kv_toast = setTimeout(function () { toast.hidden = true; }, 3000);
        }
    });
})();

// Reveal on scroll animations
(function () {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
        items.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });
})();


