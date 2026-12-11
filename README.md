# Dune Archive

An interactive fan archive of the Dune universe: every novel, film and series, the Great Houses and their crests, a map of the known worlds, a countdown to Dune: Part Three, and a four-level lore quiz.

Built with Next.js 16 (App Router), React 19, TypeScript and Framer Motion.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Intro gate |
| `/saga`, `/saga/timeline` | Every work as a poster grid or a timeline, with a detail sheet for each (story, facts, crew, cast and trailer) |
| `/houses` | Fourteen house crests, a crest wall with filters, and the chronicle |
| `/worlds` | Star map of nine worlds with fold-space travel and a detail panel for each |
| `/messiah` | Dune: Part Three countdown |
| `/trial` | Lore quiz: four levels, each unlocks the next |

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start` and `npm run typecheck`.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `TMDB_API_KEY` | No | Posters, backdrops, cast photos, film facts and trailers from [TMDB](https://www.themoviedb.org/settings/api). A v3 key or a v4 read token both work. Server-only. Without it, the site uses its own generated artwork. |
| `NEXT_PUBLIC_SITE_URL` | In production | The public URL, e.g. `https://dune.example.com`. Used for canonical links, `sitemap.xml`, `robots.txt` and share cards. On Vercel it defaults to the production domain. |

## Deploy

**Vercel (simplest):** import the repository, add `TMDB_API_KEY` (and `NEXT_PUBLIC_SITE_URL` if you use a custom domain) under Project → Settings → Environment Variables, and deploy. No other configuration is needed.

**Any Node host:** run `npm ci && npm run build`, then `npm start` (it serves on port 3000; set `PORT` to change it). Set the environment variables before building, because pages are prerendered at build time.

Pages are static and refresh their TMDB data once a day.

## Production notes

- **Security headers** are set in `next.config.ts`: Content-Security-Policy, HSTS, frame denial, nosniff, referrer policy and permissions policy. To load images from a new host, add it to `img-src` in the CSP.
- **Service worker** (`public/sw.js`) caches hashed build assets and keeps recent pages for offline reading. Bump `VERSION` in that file to clear old caches.
- **SEO:** `robots.txt`, `sitemap.xml`, canonical links, Open Graph and Twitter cards, and a generated share image.
- **Errors:** custom 404, error and global-error pages.

## Content and credits

Lore, facts, house histories, world notes and quiz questions are written for this fan site and live in `lib/dune/`. Book covers come from [Open Library](https://openlibrary.org). Film and series images and data come from [TMDB](https://www.themoviedb.org); this product uses the TMDB API but is not endorsed or certified by TMDB.

Dune and related names belong to their rights holders. This is an unofficial fan project.

## License

Code is MIT licensed; see [LICENSE](LICENSE). That covers the code only, not Dune names, artwork or images from third parties.
