# Subash Santhakumar — Portfolio

A dark, neon-lime portfolio website for **Subash Santhakumar**, Senior Graphic Designer & VFX Artist.
Design theme inspired by [landonorris.com](https://landonorris.com) — near-black canvas, neon-lime accents,
bold display type, full-viewport hero, alternating work blocks, scroll reveals and an image lightbox.

## Stack
Pure static site — **HTML + CSS + vanilla JS**. No build step, no dependencies.

```
index.html          # markup
css/style.css       # all styling + theme tokens
js/main.js          # loader, nav, scroll reveals, lightbox, cursor glow
assets/
  headshot.jpg
  favicon.svg
  Subash-Santhakumar-Resume.pdf
  work/             # optimized gallery images
```

## Run locally
Just open `index.html`, or serve it:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy (Vercel)
This is a zero-config static site.

```bash
npm i -g vercel
vercel --prod
```

Or import the GitHub repo at [vercel.com/new](https://vercel.com/new) — no framework, no build command, output dir = root.

## Credits
Content & artwork © Subash Santhakumar. Built from his 2026 portfolio & résumé.
