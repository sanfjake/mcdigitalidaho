# Mini-Cassia Digital

Static, mobile-first business website for a Southern Idaho web design and digital services business. No framework, build step, paid fonts, external images or runtime dependency required.

Production domain: mcdigitalidaho.com. The www hostname is also configured on the Cloudflare Pages project.
Repository: sanfjake/mcdigitalidaho, main branch. Repository is public; never commit private client information, passwords, API keys, or credentials.

## Local preview

Clone this repository, then run `python3 -m http.server 8000` in the repository root and visit http://localhost:8000.

## Cloudflare Pages

Connect this GitHub repository in Cloudflare Workers & Pages using Git integration. Select main, no framework preset, leave the build command empty and use . as the output directory (repository root). Deploy a preview and verify it before attaching the custom domain. Check Cloudflare's current setup instructions and plan terms. Register or connect the domain separately; adding a custom domain does not purchase it. Verify DNS and HTTPS before public use. The _headers file provides basic static security headers for Pages.

## Required before public launch

- Confirm ownership of mcdigitalidaho.com, business-name clearance, business registration and chosen branding. No domain purchase or registration is implied by this repository.
- Verify the forwarding destination for help@mcdigitalidaho.com and test inbound delivery before enabling the website contact link in production. The mail link is available with JavaScript disabled.
- If using the quote form, configure an approved HTTPS endpoint, confirm CORS and privacy requirements, then set formEndpoint in assets/config.js. Test delivery, success and failure behavior and add appropriate spam protection. Until configured, the form remains hidden and visitors can request a quote by email. Never request sensitive patient or payment data via the form.
- Confirm written terms, including scope, taxes, cancellation, maintenance, revisions, and domain ownership. No performance or income guarantees.
- Verify business and contact information, accessibility, links and service coverage. Add an appropriate privacy notice before receiving form submissions. Add portfolio examples only after permission and verification.
- Confirm the canonical URL, robots.txt and sitemap.xml on the custom domain. The pages.dev production hostname carries a noindex response header.

## File layout

- index.html: landing page, services, pricing, approach and quote section.
- assets/styles.css: responsive design and accessibility styles.
- assets/logo.svg: provisional brand mark.
- assets/config.js: contact configuration (no secrets).
- assets/site.js: configured quote submission.
- _headers: Cloudflare Pages response headers.

The hero illustration is a fictional website example, not a client portfolio piece.
