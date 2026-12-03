// Zyron Studios site script. No third-party code; works with a strict CSP (script-src 'self').
{
  const $ = (s, r = document) => r.querySelector(s);

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const form = $('#project-form');
  const status = $('#form-status');
  const submit = $('#f-submit');
  const pkgSelect = $('#f-package');

  // "Get a quote" buttons: pick the package and jump to the form
  for (const b of document.querySelectorAll('[data-package]')) {
    b.addEventListener('click', () => {
      if (pkgSelect) pkgSelect.value = b.dataset.package;
      const contact = $('#contact');
      if (contact) contact.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      const first = $('#f-name');
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 450);
    });
  }

  if (form) {
    const fields = [
      { el: $('#f-name'), err: $('#e-name'), msg: 'Please tell us your name.' },
      { el: $('#f-email'), err: $('#e-email'), msg: 'Please enter a valid email address.' },
      { el: $('#f-phone'), err: $('#e-phone'), msg: 'Use digits, spaces and + only.' },
      { el: $('#f-msg'), err: $('#e-msg'), msg: 'A sentence or two about the project helps (15+ characters).' },
      { el: $('#f-consent'), err: $('#e-consent'), msg: 'Please tick this so we can reply to you.' }
    ];

    const check = (f) => {
      if (!f.el) return true;
      if (f.el.type !== 'checkbox' && typeof f.el.value === 'string') f.el.value = f.el.value.replace(/^\s+/, '');
      const ok = f.el.checkValidity();
      const wrap = f.el.closest('.field');
      if (wrap) wrap.classList.toggle('bad', !ok);
      f.el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (f.err) {
        f.err.textContent = ok ? '' : f.msg;
        if (!ok) f.el.setAttribute('aria-describedby', f.err.id); else f.el.removeAttribute('aria-describedby');
      }
      return ok;
    };

    for (const f of fields) {
      if (!f.el) continue;
      f.el.addEventListener('blur', () => { if (f.el.value || f.el.type === 'checkbox') check(f); });
      f.el.addEventListener('input', () => { if (f.el.getAttribute('aria-invalid') === 'true') check(f); });
      f.el.addEventListener('change', () => { if (f.el.type === 'checkbox') check(f); });
    }

    const show = (kind, text) => {
      status.className = 'status ' + kind;
      status.textContent = text;
    };

    let lastSent = 0;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const results = fields.map(check);
      if (results.includes(false)) {
        const firstBad = fields[results.indexOf(false)].el;
        if (firstBad) firstBad.focus();
        show('no', 'Please fix the highlighted fields.');
        return;
      }

      // Inside a preview frame (e.g. a design preview) there is no form backend.
      if (window.top !== window.self) {
        show('info', 'Preview only: on the live site this sends your enquiry straight to the Zyron Studios inbox.');
        return;
      }

      // Light client-side throttle; real spam protection happens on the server (honeypot + filtering).
      const now = Date.now();
      if (now - lastSent < 15000) {
        show('info', 'Thanks, we already have that. Give it a few seconds before sending again.');
        return;
      }

      submit.disabled = true;
      show('info', 'Sending…');
      try {
        const body = new URLSearchParams(new FormData(form)).toString();
        const res = await fetch(form.getAttribute('action') || '/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body,
          credentials: 'same-origin'
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        lastSent = now;
        form.reset();
        show('ok', 'Thank you! Your enquiry is in. We\'ll get back to you with next steps soon.');
      } catch (err) {
        show('no', 'Sorry, that didn\'t send. Please try again, or message us on Instagram @wearezyronstudios.');
      } finally {
        submit.disabled = false;
      }
    });
  }
}
