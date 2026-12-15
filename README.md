# Mini-Cassia Digital

Static website for Jake Sanford’s Southern Idaho web design business, based in Rupert. The production site is [mcdigitalidaho.com](https://mcdigitalidaho.com/).

## Run locally

Run `python3 -m http.server 8000` in the repository root and open http://localhost:8000. Cloudflare Pages publishes the root of the main branch without a build step.

## Site maintenance

The homepage contains the portfolio, pricing and quote link. Each directory under `services/` and `service-areas/` contains a standalone HTML page. When adding a page, update its title, description, canonical URL, structured data, internal links and sitemap.xml.

Quote requests use the public email in assets/config.js. The homepage includes a working HTML mail link for visitors with JavaScript disabled. To enable the optional quote form, set an approved HTTPS endpoint and verify form delivery.

## Assets

The portfolio screenshots show Overland Fitness and Mini-Cassia Chiropractic. The founder portrait shows Jake Sanford.

Perrine Bridge photograph by Alaskan Dude (Frank Kovalchek), cropped, resized and encoded as WebP. [Original photograph](https://commons.wikimedia.org/wiki/File:Perrine_Bridge_spanning_the_Snake_River_at_Twin_Falls,_Idaho.jpg) · [CC BY 2.0 license](https://creativecommons.org/licenses/by/2.0/).

DM Sans and Instrument Serif are self-hosted under the SIL Open Font License. The license texts are in assets/.
