# node-astro-static

Minimal **Astro static** fixture (default `output: 'static'`).

- `astro build` → static site in `dist/` (no server).
- `start` script serves it: `serve dist -l ${PORT:-8080}`.

## Expected on deploy
**Astro static → statik `dist`; serve veya start gerekir. Verify.**
- The static output is not runnable on its own; it needs either a static-serve
  path or a `start` command that serves `dist/`.
- Here a `start` script (`serve dist`) provides that, so launch should resolve
  via the generic npm-start path.
