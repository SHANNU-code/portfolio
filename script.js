'use strict';

/* ======================================================================
   SITE CONFIG — edit these values before publishing your site.
   See README.md for step-by-step instructions.
   ====================================================================== */
const SITE_CONFIG = {
  // How the contact form sends messages:
  //  'demo'     -> not connected yet (default; shows a setup note)
  //  'netlify'  -> site hosted on Netlify, with Netlify Forms enabled
  //  'endpoint' -> Formspree / Web3Forms / any URL that accepts a form POST
  //  'whatsapp' -> opens WhatsApp with the message pre-filled
  //  'email'    -> opens the visitor's email app with the message pre-filled
  FORM_MODE: 'whatsapp',

  // Netlify-hosted copy: deliver the form by e-mail through Netlify Forms
  // when the page is served from *.netlify.app. GitHub Pages / local previews
  // automatically keep using FORM_MODE above (WhatsApp).
  NETLIFY_FORMS_ON_NETLIFY: true,

  // For FORM_MODE 'endpoint': e.g. 'https://formspree.io/f/yourid'
  // (for Web3Forms use 'https://api.web3forms.com/submit' and add the
  //  hidden access_key input described in README.md)
  FORM_ENDPOINT: '',

  // Digits only, with country code. Example: '9198XXXXXXXX'
  WHATSAPP_NUMBER: '917842697704',

  // Example: 'you@example.com'
  EMAIL: 'shanmukhaanand20@gmail.com',
};

/* ======================================================================
   MOBILE NAVIGATION
   ====================================================================== */
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    if (!event.target.closest('.header-inner')) setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) setOpen(false);
  });
}

/* ======================================================================
   CONTACT DETAILS (WhatsApp / e-mail links shown above the form)
   ====================================================================== */
function initContactDetails() {
  const waItem = document.getElementById('contact-wa-item');
  const waLink = document.getElementById('contact-wa-link');
  const mailItem = document.getElementById('contact-email-item');
  const mailLink = document.getElementById('contact-email-link');
  const none = document.getElementById('contact-none');
  let shown = 0;

  const waNumber = String(SITE_CONFIG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  if (waNumber && waItem && waLink) {
    waLink.href = 'https://wa.me/' + waNumber;
    waLink.textContent = 'Chat on WhatsApp ↗';
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waItem.hidden = false;
    shown += 1;
  }

  const email = String(SITE_CONFIG.EMAIL || '').trim();
  if (email && mailItem && mailLink) {
    mailLink.href = 'mailto:' + email;
    mailLink.textContent = email;
    mailItem.hidden = false;
    shown += 1;
  }

  if (none) none.hidden = shown > 0;
}

/* ======================================================================
   CONTACT FORM
   ====================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('cf-submit');
  const fields = {
    name: document.getElementById('cf-name'),
    contact: document.getElementById('cf-contact'),
    service: document.getElementById('cf-service'),
    message: document.getElementById('cf-message'),
  };

  function setStatus(message, type) {
    statusEl.textContent = message || '';
    statusEl.className = 'form-status' + (type ? ' ' + type : '');
  }

  function messageText(data) {
    return [
      'New project enquiry from my portfolio website',
      '',
      'Name: ' + data.name,
      'Contact: ' + data.contact,
      'Service: ' + data.service,
      data.budget ? 'Budget: ' + data.budget : '',
      '',
      'Message:',
      data.message,
    ].filter((line, index, arr) => !(line === '' && arr[index - 1] === '')).join('\n');
  }

  function validate(data) {
    const problems = [];
    if (!data.name || data.name.length < 2) problems.push(['name', 'Please enter your name.']);
    if (!data.contact) problems.push(['contact', 'Please add an email or WhatsApp number so I can reply.']);
    if (!data.service) problems.push(['service', 'Please choose a service (or "Something else").']);
    if (!data.message || data.message.length < 10) problems.push(['message', 'Please describe your project in at least 10 characters.']);

    Object.values(fields).forEach((el) => el.classList.remove('invalid'));
    if (problems.length) {
      problems.forEach(([key]) => fields[key].classList.add('invalid'));
      fields[problems[0][0]].focus();
      setStatus(problems[0][1], 'err');
      return false;
    }
    return true;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('', '');

    const fd = new FormData(form);

    // Honeypot: bots fill the hidden "company" field; humans leave it blank.
    if (String(fd.get('company') || '').trim() !== '') return;

    const data = {
      name: String(fd.get('name') || '').trim(),
      contact: String(fd.get('contact') || '').trim(),
      service: String(fd.get('service') || '').trim(),
      budget: String(fd.get('budget') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };
    if (!validate(data)) return;

    const mode = SITE_CONFIG.FORM_MODE;
    const endpoint = String(SITE_CONFIG.FORM_ENDPOINT || '').trim();
    const waNumber = String(SITE_CONFIG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    const email = String(SITE_CONFIG.EMAIL || '').trim();
    const text = messageText(data);

    // --- Netlify-hosted copy: deliver to the owner's inbox via Netlify Forms ---
    // Only runs on *.netlify.app; GitHub Pages and local previews keep using FORM_MODE.
    const host = String(window.location.hostname || '').toLowerCase();
    if (SITE_CONFIG.NETLIFY_FORMS_ON_NETLIFY === true && (host === 'netlify.app' || host.endsWith('.netlify.app'))) {
      const body = new URLSearchParams();
      fd.forEach((value, key) => body.append(key, String(value)));
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
        if (!res.ok) throw new Error('Netlify Forms returned ' + res.status);
        form.reset();
        setStatus('Thanks! Your enquiry has been sent. I usually reply within 24 hours.', 'ok');
      } catch (err) {
        setStatus('Could not send right now. Please try again in a minute, or use the WhatsApp / email link above.', 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send enquiry';
      }
      return;
    }

    // --- WhatsApp mode ---
    if (mode === 'whatsapp') {
      if (!waNumber) {
        setStatus('WhatsApp is not set up yet (add WHATSAPP_NUMBER in script.js).', 'err');
        return;
      }
      window.open('https://wa.me/' + waNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      form.reset();
      setStatus('Opening WhatsApp with your message — please press Send there.', 'ok');
      return;
    }

    // --- E-mail (mailto) mode ---
    if (mode === 'email') {
      if (!email) {
        setStatus('E-mail is not set up yet (add EMAIL in script.js).', 'err');
        return;
      }
      window.location.href = 'mailto:' + email
        + '?subject=' + encodeURIComponent('Project enquiry — ' + data.service)
        + '&body=' + encodeURIComponent(text);
      setStatus('Opening your email app with the message — please press Send there.', 'ok');
      return;
    }

    // --- Demo mode: not connected yet ---
    if (mode === 'demo') {
      setStatus('This form is not connected yet. Site owner: set FORM_MODE in script.js and see README.md → "Make the contact form work".', 'info');
      return;
    }

    // --- Netlify Forms mode ---
    if (mode === 'netlify') {
      const body = new URLSearchParams();
      fd.forEach((value, key) => body.append(key, String(value)));
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
        if (!res.ok) throw new Error('Netlify Forms returned ' + res.status);
        form.reset();
        setStatus('Thanks! Your enquiry has been sent. I usually reply within 24 hours.', 'ok');
      } catch (err) {
        setStatus('Could not send right now. Please try again in a minute, or use the WhatsApp / email link above.', 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send enquiry';
      }
      return;
    }

    // --- Endpoint mode: Formspree / Web3Forms / custom ---
    if (mode === 'endpoint') {
      if (!/^https:\/\//i.test(endpoint)) {
        setStatus('Form endpoint is not configured. Site owner: set FORM_ENDPOINT in script.js.', 'err');
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('Form endpoint returned ' + res.status);
        form.reset();
        setStatus('Thanks! Your enquiry has been sent. I usually reply within 24 hours.', 'ok');
      } catch (err) {
        setStatus('Could not send right now. Please try again in a minute, or use the WhatsApp / email link above.', 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send enquiry';
      }
      return;
    }

    setStatus('Form mode is not recognised. Site owner: check FORM_MODE in script.js.', 'err');
  });
}

/* ======================================================================
   SMALL ENHANCEMENTS
   ====================================================================== */
function initYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

function initReveal() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  const items = document.querySelectorAll('.service-card, .demo-card, .how-strip, .about-side, .contact-card');
  items.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  items.forEach((el) => observer.observe(el));

  // Safety net: never leave content hidden if the observer misbehaves.
  window.setTimeout(() => items.forEach((el) => el.classList.add('in')), 2000);
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initContactDetails();
  initContactForm();
  initYear();
  initReveal();
});
