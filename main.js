(() => {
  'use strict';

  // Add your WhatsApp number (digits only, with country code) or an email address.
  const CONTACT = { whatsapp: '', email: '' };

  const VIEWS = ['home', 'services', 'about', 'talents', 'contact'];
  const main = document.getElementById('main');
  const links = document.querySelectorAll('.nav-links a');

  const titleCase = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function route() {
    const name = location.hash.slice(1);
    const current = VIEWS.includes(name) ? name : 'home';

    VIEWS.forEach((v) => {
      document.getElementById(`view-${v}`).hidden = v !== current;
    });
    links.forEach((a) => {
      if (a.getAttribute('href') === `#${current}`) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.title = (current === 'home' ? '' : `${titleCase(current)} | `) + 'Catalyst Agency';
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  function initForm() {
    const form = document.getElementById('contact-form');
    const error = document.getElementById('form-error');
    const result = document.getElementById('result');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = [...form.elements].filter((el) => el.name);
      let valid = true;
      fields.forEach((el) => {
        const ok = el.value.trim() !== '';
        el.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
      });
      error.hidden = valid;
      if (!valid) return;

      const data = new FormData(form);
      const text = `Hello Catalyst Agency, I am ${data.get('name')} from ${data.get('business')}. I need help with: ${data.get('message')}`;

      if (CONTACT.whatsapp) {
        location.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
        return;
      }
      if (CONTACT.email) {
        location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Business diagnosis request')}&body=${encodeURIComponent(text)}`;
        return;
      }
      result.textContent = `Your message is ready. Copy it and send it to Catalyst Agency:\n\n${text}`;
      result.hidden = false;
      navigator.clipboard?.writeText(text).catch(() => {});
    });
  }

  window.addEventListener('hashchange', route);
  route();
  initForm();
})();
