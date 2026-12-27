# Ismael Mohamed — portfolio

One-page portfolio and services site for Ismael Mohamed, Arabic first with an English toggle.

Live: https://somvv3a.github.io/portfolio/

## Stack

- React 19 + Vite 7, built to static files
- Motion for the entrance and scroll animation
- three.js for the hero depth field (loaded lazily after first paint)
- Hand-written CSS, no framework
- Fonts: Changa (display), IBM Plex Sans Arabic (body), Anton (Latin display), from Google Fonts

## What is in this repo

- `index.html` — the built page
- `assets/index-*.js`, `assets/index-*.css`, `assets/heroScene-*.js` — the hashed build output. The hash in the name changes with every build, so old files must be deleted when a new build is uploaded.
- `assets/shots/` — screenshots of the projects shown on the page
- `assets/Ismael-Mohamed-CV.pdf` — the CV behind the download button
- `demos/` — standalone demo sites, plain HTML and CSS, not part of the React build

The React source lives outside this repo. This repo holds only what GitHub Pages serves.

## Deploying a change

1. In the React project, run `npm install` once, then `npm run build`.
2. Commit the new `dist/index.html` to the root of this repo, replacing the old one.
3. Commit the new files from `dist/assets/` into `assets/`, and delete the old hashed files that the new `index.html` no longer references. Leaving them costs nothing but clutter; leaving the old `index.html` in place serves the old site.
4. GitHub Pages rebuilds from `main` in about a minute. Hard-reload the live URL to check.

## Rules for the content

Real work only. Regista Store and Balloons Decor are sites built for real local businesses; the rest are demos for fictional businesses. No testimonials and no invented numbers.
