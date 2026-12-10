(() => {
  "use strict";
  const config = window.MCD_CONFIG || {};
  const email = typeof config.contactEmail === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail) ? config.contactEmail : '';
  let endpoint = '';
  try { const url = new URL(config.formEndpoint); if (url.protocol === 'https:' && !url.username && !url.password) endpoint = url.href; } catch (_) {}
  const form = document.querySelector('#quote-form');
  const status = document.querySelector('#contact-status');
  const directEmail = document.querySelector('#direct-email');
  const packageSelect = document.querySelector('#package');
  document.querySelector('#year').textContent = new Date().getFullYear();
  if (email) {
    directEmail.hidden = false;
    directEmail.href = 'mailto:' + email;
    directEmail.textContent = 'Email us: ' + email;
    status.textContent = 'Tell us a little about your business and the website you have in mind.';
  }
  if (endpoint) {
    form.hidden = false;
    status.textContent = 'Complete the form below to start a conversation about your website.';
    form.action = endpoint;
    form.method = 'POST';
  }
  document.querySelectorAll('[data-package]').forEach(link => link.addEventListener('click', () => {
    if (!form.hidden) packageSelect.value = link.dataset.package;
  }));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!endpoint || !form.reportValidity()) return;
    const submit = form.querySelector('button');
    submit.disabled = true;
    status.textContent = 'Sending your request…';
    try {
      const response = await fetch(endpoint, {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Request not accepted');
      status.textContent = 'Your request was submitted. Thank you.';
      form.reset();
    } catch (_) {
      status.textContent = 'Your request could not be confirmed. Please try again or use our email if listed.';
    } finally { submit.disabled = false; }
  });
})();
