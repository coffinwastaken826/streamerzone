# StreamerZone

Next.js (App Router, JavaScript) site for StreamerZone, Aqib's UK Firestick
subscription brand. Rebuilt from the original static HTML site on
11 December 2026 — same content, same prices, same WhatsApp ordering.

## Run it

```bash
npm install
npm run dev     # local development
npm run build   # static export into out/
```

The build uses `output: 'export'`, so `out/` is plain HTML that works on
Vercel and can also be zipped for Hostinger.

## Where things live

- `app/` — one folder per route (21 routes, clean URLs, no `.html`)
- `components/` — Header, Footer, PricingCards, PosterRow (with details
  modal), EventCards, FaqAccordion, TrustCards, StatsBand, FloatingWhatsApp
- `lib/site.js` — brand constants: WhatsApp number, prefilled messages,
  plans and prices. **Change the WhatsApp number here and every link on
  the site follows.**
- `lib/content-data.js` — poster rows, event cards and FAQ items
- `app/globals.css` — design tokens as CSS variables at the top; edit
  those to reskin the whole site
- `public/` — images, favicons, `llms.txt`

Canonicals point at https://streamerzoneuk.vercel.app until a custom
domain is attached.
