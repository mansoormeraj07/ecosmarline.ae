/* Eco Smart Line — small progressive-enhancement script (no dependencies). */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');

  // ---------- header shadow on scroll ----------
  var header = d.querySelector('[data-header]');
  var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- mobile menu ----------
  var toggle = d.querySelector('[data-menu-toggle]');
  var menu = d.querySelector('[data-mobile-menu]');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    d.body.classList.toggle('menu-open', open);
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }

  // ---------- reveal on scroll ----------
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ---------- analytics events (only if GA4/GTM present) ----------
  function track(name, params) {
    try {
      if (window.gtag) window.gtag('event', name, params || {});
      else if (window.dataLayer) window.dataLayer.push(Object.assign({ event: name }, params || {}));
    } catch (e) { /* ignore */ }
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest('[data-track]');
    if (a) track(a.getAttribute('data-track'), { link_url: a.href || '', page_path: location.pathname });
  });

  // ---------- quote forms ----------
  var tokenPromise = null;
  function getToken() {
    if (!tokenPromise) {
      tokenPromise = fetch('/api/quote.php?token=1', { credentials: 'same-origin', headers: { Accept: 'application/json' } })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
        .catch(function () { tokenPromise = null; return null; });
    }
    return tokenPromise;
  }

  var forms = d.querySelectorAll('[data-quote-form]');
  forms.forEach(function (form) {
    var started = Date.now();
    form.querySelector('[data-ts]').value = String(Math.floor(started / 1000));
    form.querySelector('[name=page]').value = location.pathname;
    var status = form.querySelector('[data-form-status]');
    var btn = form.querySelector('button[type=submit]');
    form.addEventListener('focusin', function () { getToken(); }, { once: true });

    function setError(field, msg) {
      var wrap = field.closest('.field');
      field.setAttribute('aria-invalid', 'true');
      var err = wrap.querySelector('.field-error');
      if (!err) { err = d.createElement('p'); err.className = 'field-error'; err.id = field.id + '-err'; wrap.appendChild(err); }
      field.setAttribute('aria-describedby', err.id);
      err.textContent = msg;
    }
    function clearErrors() {
      form.querySelectorAll('[aria-invalid]').forEach(function (f) { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
      form.querySelectorAll('.field-error').forEach(function (e) { e.remove(); });
    }
    function validate() {
      clearErrors();
      var ok = true, first = null;
      var checks = [
        ['name', function (v) { return v.length >= 2; }, 'Please enter your name.'],
        ['phone', function (v) { return /^[+0-9 ()-]{7,25}$/.test(v); }, 'Please enter a valid phone number.'],
        ['email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, 'Please enter a valid email address.'],
        ['location', function (v) { return v !== ''; }, 'Please choose your emirate.'],
        ['service', function (v) { return v !== ''; }, 'Please choose a service.'],
      ];
      checks.forEach(function (c) {
        var f = form.elements[c[0]];
        if (!c[1](f.value.trim())) { ok = false; setError(f, c[2]); first = first || f; }
      });
      if (first) first.focus();
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      btn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      getToken().then(function (t) {
        if (!t || !t.token) throw new Error('token');
        form.querySelector('[data-csrf]').value = t.token;
        return fetch(form.action, { method: 'POST', body: new FormData(form), credentials: 'same-origin', headers: { Accept: 'application/json' } });
      }).then(function (r) {
        return r.json().catch(function () { return { ok: false }; }).then(function (j) { j.status = r.status; return j; });
      }).then(function (res) {
        if (res.ok) {
          track('generate_lead', { form: 'quote', service: form.elements.service.value });
          form.reset();
          status.className = 'form-status is-ok';
          status.textContent = 'Thank you. Your enquiry has been sent. We will reply within one working day.';
          setTimeout(function () { location.href = '/thank-you/'; }, 1200);
        } else {
          if (res.errors) Object.keys(res.errors).forEach(function (k) { if (form.elements[k]) setError(form.elements[k], res.errors[k]); });
          throw new Error(res.message || 'send');
        }
      }).catch(function (err) {
        status.className = 'form-status is-error';
        var msg = err && err.message && err.message.length > 12 ? err.message : 'Sorry, the form could not be sent.';
        status.innerHTML = msg + ' Please try again or <a href="https://wa.me/971553391907" target="_blank" rel="noopener">message us on WhatsApp</a>.';
        tokenPromise = null;
      }).then(function () { btn.disabled = false; });
    });
  });
})();
