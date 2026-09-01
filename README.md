# Priyankar P — Website & UX Design Studio

Production source for **priyankarp.com** — an independent website & UX design studio site.

**Canonical domain:** `https://www.priyankarp.com` (redirect `priyankarp.com` → `www`)

---

## 1. Technology stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS 3.4 (custom design tokens in `src/index.css`) |
| Routing | React Router 7 (client-side, `BrowserRouter`) |
| Animation | GSAP 3 + ScrollTrigger, Lenis smooth scroll (both disabled under `prefers-reduced-motion`) |
| Font | **Manrope** 400/500/600/700/800 via Google Fonts |
| Output | **100% static** — plain HTML/CSS/JS in `dist/`. No server runtime, no database, no SSR. |

## 2. Requirements

- Node.js **20+** (only needed to build; not needed on the server)
- npm 10+

## 3. Installation

```bash
npm install
```

## 4. Development

```bash
npm run dev        # http://localhost:3000
```

## 5. Production build

```bash
npm run build      # type-checks, then outputs static site to dist/
npm run preview    # optional: serve the build locally to verify
```

Deploy the **contents of `dist/`** — that folder *is* the website.

## 6. Environment variables

**None required.** The site is fully static. `.env.example` documents this and
reserves a spot for an optional future analytics ID. No secrets exist anywhere
in this project.

## 7. Hosting requirements

Any static hosting works. The project ships ready-made config for each:

| Platform | What to do | Included config |
|---|---|---|
| **Netlify** | Drag `dist/` into Netlify Drop, or connect repo (build `npm run build`, publish `dist`) | `dist/_redirects`, `dist/_headers` |
| **Vercel** | Import repo, framework preset "Vite" (build `npm run build`, output `dist`) | `vercel.json` |
| **Cloudflare Pages** | Build `npm run build`, output `dist` | `dist/404.html` + `dist/_headers` |
| **cPanel / Apache** | Upload `dist/` contents into `public_html/` | `dist/.htaccess` (SPA rewrite + HTTPS + cache headers) |
| **Nginx** | See config below | — |
| **GitHub Pages / S3 / any static host** | Upload `dist/`; configure SPA fallback to `index.html` | `dist/404.html` |

### Nginx server block

```nginx
server {
    listen 443 ssl;
    server_name www.priyankarp.com;
    root /var/www/priyankarp;
    index index.html;

    location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
    location /work/   { expires 1y; add_header Cache-Control "public, immutable"; }

    location / { try_files $uri $uri/ /index.html; }   # SPA fallback
}
```

> **The one requirement that matters:** because routing is client-side, unknown
> paths must serve `index.html` (status 200). All configs above already do this.

## 8. Domain configuration (DNS)

Canonical host is **www.priyankarp.com**. Point both names at your host, then
redirect apex → www (host-specific; on Netlify/Vercel/Cloudflare this is
automatic once both domains are added).

| Record | Name | Value |
|---|---|---|
| `A` (apex) | `priyankarp.com` | your host's anycast/IP (Netlify `75.2.60.5`; Cloudflare/Vercel: use their `CNAME` flattening per dashboard) |
| `CNAME` | `www` | your host's target (e.g. `yoursite.netlify.app`, `cname.vercel-dns.com`) |

Do not invent values — copy them from your hosting dashboard after adding the domain.

## 9. HTTPS

- **Netlify / Vercel / Cloudflare Pages:** automatic Let's Encrypt — nothing to do.
- **cPanel:** enable AutoSSL (or Let's Encrypt) for both `priyankarp.com` and `www.priyankarp.com`. The included `.htaccess` already forces HTTP → HTTPS.
- **Nginx:** `certbot --nginx -d priyankarp.com -d www.priyankarp.com`.

## 10. Contact form

The form (`/contact`) validates client-side (required fields, email format),
has a hidden honeypot spam trap, and supports **two delivery modes**:

**Mode A — mailto (default, works with zero configuration).** Submitting opens
the visitor's email app with the enquiry pre-filled, addressed to the studio
inbox. No backend, nothing to configure, no personal data touches the server.

**Mode B — direct endpoint (recommended for production).** Create a free form
on Formspree (or Basin / Netlify Forms), then set `FORM_ENDPOINT` in
`src/lib/site.ts`:

```ts
export const FORM_ENDPOINT = 'https://formspree.io/f/your-id'
```

The form then POSTs directly with loading, success and error states — no
email-app dependency, nothing lost on mobile. Spam protection comes from the
honeypot plus the provider's built-in filtering. No backend code required.

- Displayed everywhere: **hello@priyankarp.com**
- `mailto:` delivery address: the founder's real inbox (set in `src/lib/site.ts` as
  `CONTACT_EMAIL`). The gmail address never appears in the UI.
- For `hello@priyankarp.com` itself, set up domain email forwarding (Zoho Mail /
  Google Workspace / your registrar's forwarding) to the real inbox — that is a
  DNS/mail-provider task, not code.

## 11. Analytics

**None installed** (deliberate — nothing tracks visitors today). To enable
Plausible (privacy-friendly, no cookie banner needed): create a site for
`priyankarp.com` at plausible.io, then uncomment the marked snippet in the
`<head>` of `index.html` and rebuild. For GA4, paste the `gtag.js` snippet
from your GA property in the same place.

## 12. SEO

- **Titles/descriptions/canonicals:** per-route, managed in `src/App.tsx` (`meta` map + `routeMeta()`).
- **Open Graph / Twitter cards:** `index.html`, image at `public/og-image.png` (1200×630, brand-drawn).
- **Structured data:** JSON-LD `ProfessionalService` in `index.html`.
- **`public/sitemap.xml`:** all 13 canonical URLs. Update it when you add a page.
- **`public/robots.txt`:** allow all + sitemap reference.
- **`public/llms.txt`:** a plain-language studio summary for AI assistants and
  LLM crawlers (ChatGPT, Perplexity, Claude) — helps the studio surface
  correctly in AI-driven search. Update it when services or focus change.

## 13. Route inventory

```
/                      Home — studio positioning & selected work
/work                  Case-study index (editorial)
/work/dawnpulse        DawnPulse — Marketing Analytics case study
/work/frameworkfirst   Framework First — EdTech case study
/services              Services (problem-led)
/approach              Approach — the six-stage method
/studio                Studio — philosophy, model, founder
/insights              Notes & essays
/faq                   FAQ
/contact               Start a Project — intake form
/privacy               Privacy Policy
/terms                 Terms & Conditions
/sitemap               HTML site map
*                      Branded 404 ("This page doesn't exist.")
```

**Legacy URLs:** `/process` → `/approach` and `/about` → `/studio` are permanent
redirects — client-side (`Navigate` in `src/App.tsx`) plus server-level rules in
`public/_redirects` (Netlify), `public/.htaccess` (Apache) and `vercel.json` (Vercel).
Unknown case-study slugs redirect to `/work`; all other unknown paths render the
branded 404.

## 14. Image handling

- Case-study images live in `public/work/` (`dawnpulse-*`, `frameworkfirst-*`), referenced from `src/data/projects.ts`.
- Brand assets: `public/logo-blue.png`, `public/logo-white.png`, favicons, `og-image.png`.
- Hero case-study images use `fetchpriority="high"`; below-fold images lazy-load.
- To add an image: drop it in `public/work/` (or a new subfolder) and reference `/work/your-file.png`.

## 15. How to update content

| What | Where |
|---|---|
| Case studies (text, images, meta) | `src/data/projects.ts` |
| FAQ entries | `src/data/faq.ts` |
| Email addresses / phone | `src/lib/site.ts` |
| Page titles & meta descriptions | `src/App.tsx` (`meta` map) |
| Service list | `src/sections/CoreServices.tsx` |
| Footer social links | `src/sections/Footer.tsx` (`socials` array) |

## 16. How to redeploy

```bash
npm install        # first time only
npm run build      # outputs dist/
# upload dist/ to your host (or git-push if the host builds for you)
```

## 17. Quality gates already passed on this build

- axe-core WCAG 2.2 AA: **0 violations across all routes** (tested after animations settle)
- No horizontal overflow at 1440 / 1024 / 768 / 390 / 360 px
- No broken internal links; no failed asset requests; no console errors
- Keyboard: skip link, focus-visible styles, accessible tablist, mobile menu `aria-controls`
- `prefers-reduced-motion`: all animation pre-states are bypassed; content never hidden
- Bundle: 121 kB JS (gzip) + 6.6 kB CSS (gzip), font `display=swap`, immutable-cached fingerprinted assets
