# Road-trip guide site

A small static site built from the Markdown in
`estate-travel-and-expenses/road-trip-guide`. No framework, no JavaScript on the
pages.

## Update the content

```bash
npm install
npm run sync      # copy the guide's Markdown into guide/ (from ../estate-travel-and-expenses)
npm run build     # guide/ -> dist/
npm run check     # every internal link resolves, no trip calendar dates left
```

Edit the guide in the estate repo, then sync, build, check and commit `guide/`.

## Maps

Put Google My Maps share links in `maps.json`: `"trip"` shows on the home page
and itinerary, `"1"`–`"12"` add an "Open Day N map" button to each day page. An
empty string means no button.

## Privacy choices

- Calendar dates inside the trip window are rewritten as **Day 1–31** at build
  time (Day 1 = the first driving day). Day-page URLs are `/days/day-N`.
- Hotel names and addresses are published, with map and directions links.
- Every page is `noindex, nofollow` (meta tag and `X-Robots-Tag` header), sends no
  referrer to the sites it links to, and loads nothing from other hosts (CSP
  `default-src 'none'`). No analytics.

## Hosting

Cloudflare Workers static assets (`wrangler.jsonc`). In Workers Builds set the
build command to `npm run build` and the deploy command to `npx wrangler deploy`.
