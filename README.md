# Muhammad Waseem Zia — Portfolio

A cinematic, midnight-navy personal site for a Senior Software Engineer.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · three.js + React Three Fiber (3D) · Motion (UI animation) · Lenis (smooth scroll) · Lucide icons

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Edit content — no component changes needed

| What | File |
| --- | --- |
| Name, email, phone, links, availability, SEO | `src/content/site.ts` |
| Expertise tabs + skills list | `src/content/skills.ts` |
| Career timeline | `src/content/experience.ts` |
| Projects & case studies (`/work/[slug]`) — first one is "featured" | `src/content/projects.ts` |
| Portrait / résumé | `public/images/`, `public/resume/` |

Years of experience are computed from `CAREER_START` in `site.ts` (shown as "4+", rolls to "5+" automatically).

**Real screenshots:** put images in `public/projects/` and add `images: [{ src, alt }]` to a project; otherwise an illustrative interface drawn in code is shown and labelled as illustrative.

## Motion & 3D

- `src/components/three/ParticleGlobe.tsx` — custom GLSL point-cloud globe that assembles from a scattered cloud, with request "packets" travelling along arcs.
- `src/components/three/ChromeRings.tsx` — interlocking chrome rings lit by a procedural studio environment (no HDR downloads).
- 3D scenes are code-split and only animate while on screen.
- **Pause motion** (hero, top-right) stops 3D, marquees and auto-play; it is remembered per visitor. OS "reduce motion" is always respected.
- Above-the-fold animation is CSS-driven so content appears before JavaScript loads.

## Contact form

`POST /api/contact` sends email through [Resend](https://resend.com) when `RESEND_API_KEY` is set (see `.env.example`). Without a key, the form opens a pre-filled email in the visitor's mail app instead.

## SEO

Metadata + Open Graph (`src/app/layout.tsx`), generated share image (`opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, JSON-LD `Person` / `CreativeWork`. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
