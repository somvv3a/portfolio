# Personal portfolio — اسماعيل محمد / Ismael Mohamed

Static site (HTML + CSS + vanilla JS), Arabic-first with an English toggle.
Hosted on GitHub Pages: https://somvv3a.github.io/portfolio/

- `index.html` — all content, both languages in `data-ar` / `data-en` attributes
- `style.css` — design tokens (colours, spacing, radii, type) in `:root` at the top, then layout and responsive rules
- `main.js` — language toggle (Arabic default), header state, scroll reveal
- `assets/shots/*.webp` — real screenshots of the live projects
- `assets/Ismael-Mohamed-CV.pdf` — the CV download

Web work only. Regista Store and Balloons Decor are sites built for real local
businesses; the rest are demos for fictional businesses. No testimonials and no
invented numbers.

Shared look: keep colours, spacing, radii and the font stack in the `:root`
block of `style.css` so the same design can be reused on another site verbatim.
