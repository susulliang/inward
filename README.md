# INWARD — Day Dream, Day Bar (3D Solar System Prototype)

A modular, zero-build Three.js single-page web app for **Inward** — combining concentric orbital planet rotations with a milky off-white & light sky-blue Space Age daytime aesthetic and skateboard-street display typography.

## Structure

- `index.html` — Entry point with Google Fonts (`Sedgwick Ave Display`, `Rubik`, `Space Mono`) and Three.js importmap.
- `src/styles/theme.css` — Milky off-white & pale sky-blue glassmorphic theme.
- `src/data/inwardData.js` — Modular section data for **Inward** (Sun) and orbiting bodies (**Parties**, **Healings**, **Socials**, **Elixirs**).
- `src/scene/proceduralTextures.js` — Procedural canvas textures for the giant daytime moon, soft radial halos, and pearlescent planet surfaces.
- `src/scene/InwardSolarScene.js` — Three.js solar system scene with organic breathing Sun core, tilted concentric orbits, chrome Space Age rings, raycasting, and 3D-to-2D label projection.
- `src/ui/HudController.js` — Floating 3D-tracked orbit labels & bottom quick-nav bar.
- `src/ui/SectionDrawer.js` — Slide-over detail drawer with custom inline SVG graphics and interactive RSVP/booking states.
- `src/main.js` — Application bootstrap.

## Run Locally

Serve the directory with any static HTTP server (required for ES modules):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to Cloudflare Workers

This app is prepped for Cloudflare Workers Static Assets via `wrangler.jsonc` and `.assetsignore`:

```bash
npx wrangler dev
npx wrangler deploy
```
