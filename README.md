# soros-motion-kit
Live demo: https://k86cfc6ts5-byte.github.io/soros-motion-kit/

English | [日本語](README.ja.md)

Small, dependency-light motion pieces (smoked-glass micro-interactions, dot-matrix reveal, particle morph, rift transition, problem-first explainer films). All code here is our own; no third-party code or assets were copied.

Web pieces (vanilla JS, `src/`, colours via CSS variables `--kit-accent --kit-ink`):
- `glass-dock.js` smoked-glass dock, spring magnification, gooey active blob (vertical or horizontal)
- `dot-reveal.js` halftone reveal of any image or drawing, `set(0..1)`
- `particle-morph.js` Three.js point cloud that flows between sphere, torus, Deco arches, plane (add shapes in `shapes`)
- `rift.js` jagged glowing tear between two layers, `set(0..1)`
Demo: `npm`-free, run `node_modules/.bin/vite build`, serve `dist/`. Check: `node tools/shots.mjs shots desktop`.

Film kit (`film-kit/`): 1080x1920 problem-first film (hook figure, numbered steps, stage tabs, chip captions, call to action). Edit `config.js` (sample text only, replace with real facts), then `node film-kit/render.mjs out 24` gives a silent `out/film.mp4` (about 30 s). Add voice or music afterwards with ffmpeg.


## Install
Copy `src/` into your project, or import by path. `three` is only needed for `particle-morph`.

## Contributing
Issues and pull requests are welcome: new morph shapes, dock variants, accessibility fixes, reduced-motion handling. MIT licensed.
