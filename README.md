# Han Market visitor guide

Independent Vietnamese and English visitor information for https://hanmarket.org. A native Cloudflare Worker serves the static Astro pages.

Use Node 24.12 or newer in the 24 series and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

Wrangler serves `dist` as assets and uses `src/worker.ts` for HTTPS routing and 404 responses. Its project name is `hanmarket`. No deployment is implied by a local build.

The two language homepages share verified place coordinates and corresponding FAQ content. Published opening-hour guidance links to the dated city tourism article; no third-party rating or recurring schedule is asserted in structured data.

Optional Google Analytics retains its existing measurement ID and settings pages. It loads only after an opt-in stored in localStorage. Withdrawal disables further measurement. Maps and external fonts are separate services disclosed in the privacy pages.

Both homepages link directly to the official Hai Chau forecast. The retired `/api/weather` route returns 410 with the location of the localized weather section.

Photograph originals and individual licences are listed in `src/data/photos.json` and the visible bilingual footer.
