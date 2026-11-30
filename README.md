# Gill Law Firm website (Next.js)

Rebuild of gilllawfirm.net in Next.js 16 (App Router, TypeScript, Tailwind CSS v4). Same look as the
original Divi site (navy and gold palette, Prata / Playfair / Roboto Slab / Open Sans fonts, same photos),
with the fixes from the site review applied.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit things

| What | File |
|---|---|
| Phone, fax, email, offices, social links, office hours | `src/lib/site.ts` |
| Practice areas, team bios, testimonials, "Why Choose Us" | `src/lib/content.ts` |
| News articles (empty for now) | `src/lib/posts.ts` |
| Disclaimer wording | `src/app/disclaimer/page.tsx` |
| Colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Photos | `public/images/` |

## Contact form email

The form posts to `/api/contact`, which emails through Resend. Set in the hosting environment:

```
RESEND_API_KEY=re_xxx
CONTACT_TO=attorney_gill@yahoo.com
CONTACT_FROM="Gill Law Firm <website@gilllawfirm.net>"   # domain must be verified in Resend
```

Without `RESEND_API_KEY` messages are only logged on the server.

## What changed from the WordPress site

- Phone and email in a top bar plus a "Call Now" button, click-to-call on mobile
- Home page now lists practice areas and both offices; each practice area has its own SEO page
- Removed the testimonial under the developer's name; added a testimonial disclaimer
- Old 2018 to 2020 reposted news removed; News shows "coming soon" until real posts are added
- Fixed broken icons, broken Google Maps (keyless embeds now), "Coming Soon" photo (monogram for now),
  dead Twitter link, typos, "Select Page" leftovers, missing alt text and pinch-zoom lock
- Attorney advertising disclaimer, /disclaimer page, copyright year, meta descriptions,
  LegalService schema, sitemap.xml, robots.txt, redirects for old WordPress URLs

## Before launch (needs the firm)

- [ ] Real photo of Anthony Albert Ferrigno (`src/lib/content.ts`, `image`)
- [ ] Office hours (`src/lib/site.ts`)
- [ ] Domain email instead of the Yahoo address
- [ ] State Bar numbers for the attorneys, if they want them shown
- [ ] Attorney to review the disclaimer and testimonial wording
- [ ] Real logo file, if one exists (currently a text logo with a scales icon)
