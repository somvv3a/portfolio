# Ismael Mohamed — portfolio

One-page portfolio and services site for Ismael Mohamed, Arabic first with an English toggle.

Live: https://somvv3a.github.io/portfolio/

## Stack

- React 19 + Vite 7, built to static files
- Motion for the entrance and scroll animation
- three.js for the hero depth field (loaded lazily after first paint)
- Hand-written CSS, no framework
- Fonts: Changa (display), IBM Plex Sans Arabic (body), Anton (Latin display), loaded from Google Fonts

## What is in this repo

- `app/` — the React source. This is what you edit.
  - `app/src/` — `App.jsx` (page shell), `Hero.jsx` (name, caption, hero canvas), `Content.jsx` (all copy, Arabic and English), `heroScene.js` (three.js field), `style.css`, `hero.css`
  - `app/public/` — files Vite copies into the build: `favicon.svg`, `assets/shots/` (project screenshots), `assets/*.pdf` (CV)
  - `app/index.html` — the Vite template
- `index.html` — the built page GitHub Pages serves
- `assets/` — the built output: `index-*.js`, `index-*.css`, `heroScene-*.js`, plus `shots/` and the CV PDFs the page links to. The hash in a build file's name changes on every build, so old ones must be deleted when a new build goes up.
- `demos/` — standalone demo sites, plain HTML and CSS, not part of the React build

## Run it locally

```
cd app
npm install
npm run dev
```

`npm run build` writes the built site to `app/dist/`.

## Deploying a change

1. `cd app && npm install` once, then `npm run build`.
2. Commit `app/dist/index.html` to the root of this repo as `index.html`, replacing the old one.
3. Copy the new `app/dist/assets/*.js` and `*.css` into `assets/`, and delete the old hashed files the new `index.html` no longer references. Leaving the old `index.html` in place serves the old site; leaving old hashed files costs nothing but clutter.
4. Leave `assets/shots/` and the CV PDFs where they are.
5. GitHub Pages rebuilds from `main` in about a minute. Hard-reload the live URL to check.

## Rules for the content

Real work only. Regista Store and Balloons Decor are sites built for real local businesses; the rest are demos for fictional businesses. No testimonials and no invented numbers.
