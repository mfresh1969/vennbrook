# Vennbrook Consulting (vennbrook.co.uk)

Static rebuild of the old WordPress/Bricks site with [11ty](https://www.11ty.dev/), hosted on a Cloudflare Worker with static assets. Built from the MediaFresh template (`mfresh1969/thmotors`).

| What | Where |
|---|---|
| Phone, email, LinkedIn, Turnstile site key | `src/_data/site.json` |
| Testimonials | `src/_data/testimonials.json` |
| Home page text and fees | `src/index.njk` |
| Contact form | `src/_includes/contact-form.njk` |
| Header and footer | `src/_includes/layouts/base.njk` |
| Look and feel | `src/assets/css/site.css` |
| Old URL redirects / headers | `src/static/_redirects`, `src/static/_headers` |
| Where form emails go, canonical host | `vars` in `wrangler.jsonc` |

Push to `main` and Cloudflare rebuilds and deploys in about a minute. Locally: `npm install`, then `npm start` or `npm run preview` (with the Worker).

Mail for the domain stays on 20i StackMail: its MX, SPF, DKIM, DMARC and StackMail CNAMEs are DNS-only records in the Cloudflare zone. `CONTACT_TO` must be a verified destination address.

## Status

Live on Cloudflare since 30 December 2026. Mail for the domain is still on 20i, so keep the 20i package.
