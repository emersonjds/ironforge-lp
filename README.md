# ironforge-lp

IronForge landing page: a Next.js static export (`out/`) styled with Tailwind 4 and the Forest brand tokens. Copy is pt-BR.

## Scripts

| Script | What |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Static export to `out/` |
| `npm start` | Serve `out/` with the headers in `serve.json` on `$PORT` (default 3000) |
| `npm run lint` / `lint:fix` / `format` | Biome |
| `npm run typecheck` | TypeScript |
| `npm test` / `test:coverage` | Vitest (coverage threshold 90%) |
| `npm run lhci` | Lighthouse CI, mobile and desktop (>= 0.9 per category) |

## Deploy

Railway reads `railway.json`: build `npm run build`, start `npm start`, healthcheck `/`. Security headers (CSP, X-Frame-Options and friends) and the long cache on `/_next/static/` come from `serve.json`.

## License

Proprietary. See `LICENSE`.
