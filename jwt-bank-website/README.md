# JWT Bank — Premium Metal Cards (Demo Site)

A single-page marketing website featuring an interactive 3D card carousel with scroll-scrubbed animation. Pure HTML/CSS/vanilla JS — no build step, no dependencies.

## Features

- **3D card carousel** — volumetric card stack (5 layered slices per card) with smoothstep interpolation, perspective-aware edge math, and mouse parallax tilt with inertia damping
- **Scroll-driven hero** — the deck is pinned for 420vh and scrubbed by scroll position (4 card flips), with lerp smoothing and ambient idle drift
- **Scroll effects** — swapping captions per card step, hero copy exit animation, infinite marquee, IntersectionObserver reveal sections, animated counters, top scroll progress bar
- **Client-side routing** — Home / Cards / Pricing / About pages toggled without reloads
- Respects `prefers-reduced-motion`

## Structure

```
jwt-bank-website/
├── index.html      # markup + page sections
├── css/style.css   # all styling
└── js/main.js      # carousel math, scroll logic, routing
```

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy

Works anywhere static files are served — GitHub Pages, Netlify, Vercel, or any shared host. For GitHub Pages: push to a repo, then Settings → Pages → deploy from branch → `main` / root.

## Notes

- Card face videos are loaded from external CloudFront URLs. If they're unavailable, each card falls back to a colored gradient. Replace the `CARD_VIDEOS` array in `js/main.js` with your own hosted `.mp4` files for production.
- Card numbers/names/CVVs are fictional demo data.
