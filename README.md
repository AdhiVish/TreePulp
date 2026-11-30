# TREE PULP & CO — website (design build)

React 19 + Vite + TypeScript + Tailwind v4 + motion + Lenis. Same stack as the agency's other client sites.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Where things live
- **All content**: `src/data/site.ts`. Services, case studies, articles, FAQs, process and industries are arrays: add an entry and the pages, cards, nav, footer and structured data pick it up.
- **Proton AG**: `PROTON_APPROVED` in `src/data/site.ts`. Leave it `false` until written approval; set it to `true` to show the name. (The logo slot gets added once a logo file is approved.)
- **Pages**: `src/pages/Home.tsx` (the 11 homepage sections in brief order), `src/pages/Inner.tsx` (About, Services, service template, Work, case-study template, Insights, article, Contact, Privacy, 404).
- **Hero globe**: `src/components/Globe.tsx` (canvas, pauses off-screen, static for reduced-motion).

## Before launch (placeholders)
- `BRAND.domain` and `BRAND.email` in `site.ts` (also `public/robots.txt`, `public/sitemap.xml`).
- `BRAND.formEndpoint`: a form handler (Formspree / Web3Forms / the CMS). While it is empty the form opens the visitor's mail app. Spam protection: honeypot + time check; add Cloudflare Turnstile for production.
- Analytics: load GA4/Plausible inside `applyConsent()` in `src/components/Layout.tsx` (it only runs after cookie consent).
- Remove `<meta name="robots" content="noindex">` from `index.html`.
- The logo mark is a placeholder (a tree drawn as a link graph) until the client supplies a logo.
- Privacy policy text is a draft for the client's legal review.
