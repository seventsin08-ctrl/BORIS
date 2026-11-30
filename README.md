# Boris Cafe Website

Static one-page website for Boris Cafe (golf-inspired coffee bar with an indoor putting green).

## Files
- `index.html` — page layout (hero, menu, putting green, events/booking, merch, contact)
- `assets/menu.js` — **all menu items and prices**. Edit this file to update the menu.
- `assets/app.js` — renders menu cards, tabs, search, size picker, mobile nav and scroll animations
- `assets/img/` — photos. `hero`, `signature`, `pink`, `green` are AI-generated placeholders; `cart`, `space`, `popup`, `merch` come from the Canva menu. Replace any of them with real photos using the same file name.

## Adding a real photo to a menu item
1. Save it as `assets/img/<name>-43.webp` (16:9 or 4:3 works).
2. In `assets/menu.js`, add `img: "<name>"` to the item.
3. In `assets/app.js`, add `<name>: 'assets/img/<name>-43.webp'` to `PHOTOS`.
- `assets/styles.css` — design

## Preview
Open `index.html` in a browser. No build step.

## Deploy
Any static host works (GitHub Pages, Netlify, Vercel): publish the repository root.
