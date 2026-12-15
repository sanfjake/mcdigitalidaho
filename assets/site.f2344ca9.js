(() => {
  "use strict";
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector(".mobile-nav");
  if (menu) {
    menu.addEventListener("click", event => {
      if (event.target.closest("a")) menu.open = false;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
    document.addEventListener("click", event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  }

  const form = document.querySelector("#quote-form");
  const status = document.querySelector("#contact-status");
  const directEmail = document.querySelector("#direct-email");
  if (!form || !status || !directEmail) return;

  const config = window.MCD_CONFIG || {};
  if (typeof config.contactEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail)) {
    directEmail.href = "mailto:" + config.contactEmail;
    directEmail.textContent = config.contactEmail;
  }
  if (!config.formEndpoint) return;
  let endpoint;
  try {
    endpoint = new URL(config.formEndpoint);
  } catch {
    return;
  }
  if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password) return;
  form.action = endpoint.href;
  form.method = "POST";
  form.hidden = false;
  status.textContent = "Fill out the form or email us about your website.";
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const submit = form.querySelector("button");
    submit.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Request not accepted");
      status.textContent = "Your request was submitted. Thank you.";
      form.reset();
    } catch {
      status.textContent = "Your request could not be confirmed. Please try again or email us directly.";
    } finally {
      submit.disabled = false;
    }
  });
})();
