# Portfolio

Portfolio of Talgat, a frontend developer: https://involvee.github.io/Portfolio/

Built with React 19 and Vite, plain CSS, GSAP (ScrollTrigger, SplitText), Lenis and Three.js.

## Run it

```bash
npm install
npm run dev
```

`npm run build` puts the site into `dist`. A push to `main` deploys it to GitHub Pages.

## Structure

- `src/data/projects.js`: all projects. The home page and the project pages are built from it.
- `src/data/profile.js`: contacts and skills.
- `src/sections`: parts of the pages.
- `src/components`: header, footer, icons and the 3D rings (`ringsScene.js`).
- `src/motion`: everything that moves. `useMotion` runs animations only when motion is allowed and cleans them up, `reveals.js` holds the shared effects, `PointerEffects` drives the cursor, magnetic buttons, tilt and glow through data attributes.
- `src/assets/work`: screenshots in WebP.

## Add a project

1. Put a 1200px wide page screenshot and an 800x500 cover into `src/assets/work`.
2. Add an object to `src/data/projects.js`. Its page opens at `#work-<id>`.
