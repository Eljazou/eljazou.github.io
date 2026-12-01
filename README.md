# Abdessamad El Jazouly · Portfolio

A personal portfolio with a scroll-driven 3D scene: a particle cloud that morphs
from section to section (sphere → initials → globe → tunnel → helix → `</>`)
while the camera flies along a spline. Built with React, Three.js (React Three
Fiber), custom GLSL, GSAP ScrollTrigger and Lenis.

**Live:** https://eljazou.github.io/ (also at https://eljazou.github.io/portfolio/)

## Stack

| Area | Tools |
| --- | --- |
| App | React 19, Vite |
| Styling | Tailwind CSS v4, CSS variables for the dark / light themes |
| 3D | three.js, @react-three/fiber, custom GLSL (simplex noise particles, background shader) |
| Motion | GSAP (ScrollTrigger, SplitText), @gsap/react, Lenis smooth scroll |
| Data | GitHub REST API, fetched at build time |

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run preview      # serve the production build
npm run fetch:github # refresh src/data/github.json from the GitHub API
```

`fetch:github` works without a token (60 requests an hour). Set `GITHUB_TOKEN`
for a higher limit. If the API fails, the committed snapshot is kept.

## Edit the content

Everything personal is in **`src/config/site.js`**:

- `site`: name, role, tagline, email, GitHub and LinkedIn links. Leave
  `linkedin` empty to hide it.
- `about`: bio, "what I do" and "currently learning".
- `skills`: grouped skills and their bar levels.
- `featured`: the 4 to 6 repos shown as project cards. Set `title`,
  `description`, `stack`, `image` and `demo` to override what GitHub returns.
  Screenshots go in `public/projects/`.
- `timeline`: experience and education.

The hero photo is `public/portrait.webp` (background already removed).

## Deploy

### GitHub Pages (set up)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, and
once a day so the repo data stays fresh.

1. The repository must be public (or on a paid plan for private Pages).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The site is published at `https://<user>.github.io/<repo>/`.

The workflow builds with `BASE_PATH=/` in a `<user>.github.io` repo (served at
the root) and `BASE_PATH=/<repo>/` in any other repo, so asset URLs work either
way. The same code is published from `Eljazou/eljazou.github.io` and
`Eljazou/portfolio`. If the main address changes, update the canonical and Open
Graph URLs in `index.html` and `site.siteUrl`.

### Vercel or Netlify

Import the repo, keep the defaults (build `npm run build`, output `dist`).
`BASE_PATH` is not needed there, since the site is served from `/`.

## How it is organised

```
src/
  config/site.js         all personal content
  data/github.json       GitHub snapshot (written by scripts/fetch-github.mjs)
  lib/
    store.js             shared scroll / pointer state read by the 3D scene each frame
    smoothScroll.js      Lenis + GSAP ticker + ScrollTrigger wiring
    quality.js           picks 3D quality: high, low (mobile / weak devices) or off
    reveal.js            reusable scroll reveals (SplitText line masks, fades)
    projects.js          merges featured config with GitHub data
  three/
    Scene.jsx            fixed canvas, capped pixel ratio, pauses when hidden
    Particles.jsx        morphing particle cloud (six target shapes)
    shapes.js            point-cloud generators (sphere, text, globe, tunnel, helix)
    shaders.js           GLSL: particles and the background
    CameraRig.jsx        scroll fly-through along a Catmull-Rom spline
    Background.jsx       full-screen noise gradient + HUD grid
  components/            Preloader, Cursor, Magnetic, Nav, ProjectCard, TagSphere ...
  sections/              Hero, About, Skills, Projects, Experience, Contact, Footer
```

**Scroll → 3D.** Each section wrapper has `data-stage`. As section *i* scrolls
in, a ScrollTrigger moves `stage` from *i − 1* to *i*. The particle shader blends
between shape *i − 1* and *i* (with a mid-morph burst), and the camera moves
along its spline. All of it is scrubbed, so scrolling back up reverses it.

**Pinned sections.** About pins while its rows slide in beside the initials.
Projects pins while scrolling turns a curved 3D carousel; cards swing along an
arc and move in depth.

## Performance and accessibility

- Three.js loads in its own lazy chunk, after the page text.
- Pixel ratio is capped (1.75, or 1.25 on low-end), particles drop from 9,000
  to 3,500 on phones and weak devices, and rendering stops when the tab is
  hidden or the footer covers the canvas.
- Animations use transforms and opacity only.
- `prefers-reduced-motion`: no WebGL, no smooth scrolling, no pinning; content
  shows as a static layout.
- Semantic sections and headings, alt text, a skip link, visible focus styles,
  keyboard-reachable links and form, and the custom cursor only on fine pointers.
