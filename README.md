# Men's Beauty Parlour website

> The business name, address and phone number in `src/config/business.ts` are dummy
> placeholders (URBAN EDGE, 98765 43210). Replace them with real details before going live.

React + TypeScript + Vite. Static site, no backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Where to edit content

| What                                   | File                          |
|----------------------------------------|-------------------------------|
| Phone, address, hours, About text      | `src/config/business.ts`      |
| Services and prices                    | `src/config/services.ts`      |
| Gallery photos, captions, hero photo   | `src/config/gallery.ts`       |
| Photo files                            | `src/assets/photos/`          |
| Menu links                             | `src/config/navigation.ts`    |

- A service with `price: null` shows an **Ask on WhatsApp** button and no price.
  Set `showContactForPriceLabel = true` in `services.ts` only once the owner approves
  showing "Contact for Price".
- Photos: save files in `src/assets/photos/` as `storefront`, `interior`, `parlour-1`,
  `parlour-2` (.jpg/.png/.webp). Missing photos are skipped automatically; with none,
  the gallery shows "Photo coming soon" tiles and the hero uses a black-and-gold background.

## Deploy

The `dist/` folder is a plain static site; any static host works.

- **Netlify:** drag the `dist/` folder onto app.netlify.com/drop, or connect the repo with
  build command `npm run build` and publish directory `dist`.
- **Vercel:** import the repo; it detects Vite (build `npm run build`, output `dist`).
- **Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **Shared hosting / cPanel:** upload the contents of `dist/` into `public_html/`.

After deploying, open the site on a phone and tap the WhatsApp, Call and Get Directions
buttons once to confirm they open the right apps.

## Images

- `src/assets/stock/` — decorative grooming photography (hero, service cards, booking banner),
  free under the [Unsplash License](https://unsplash.com/license); source links in
  `src/config/stock.ts`. These are mood images, not photos of the parlour, and are never used in the Gallery.
- `src/assets/photos/` — genuine photos of the parlour (About + Gallery). See the README in that folder.
