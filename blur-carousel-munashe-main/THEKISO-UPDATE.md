# Thekiso portfolio update — change log

## Foundation retained
- Original Dither Blur Three.js/WebGL rendering engine and shader system.
- Original card-buffer picking, pointer trail, helix layout, scroll/drag behavior, dither, blur chain, entry reveal, and lil-gui tuning.
- Existing project setup, dependencies, and MIT license.

## Engine extension
- `gl/scene.js` now accepts an optional `onCardClick(index)` callback in `createCarousel`.
- The callback is fired for a genuine card click (within the existing click-slop guard). The original `focusCard(hovered)` behavior still runs.
- The app-level carousel maps the clicked card index to a category route.

## Portfolio/site layer
- `lib/thekiso.js`: collection definitions and card-index routing.
- `components/SiteHeader.jsx`: Thekiso wordmark/navigation.
- `components/HeroStatement.jsx`: editorial landing statement.
- `components/Carousel.jsx`: retains original canvas engine mounting and adds category routing.
- `app/page.js`: branded home framing around the existing WebGL carousel.
- `app/work/page.js`: portfolio index.
- `app/work/[category]/page.js`: dedicated pages for five collections.
- `app/about/page.js`, `app/contact/page.js`: separate editorial pages.
- `app/globals.css`: responsive brand styling and page system.
- `app/layout.js`, `app/sitemap.js`, `app/robots.js`: site metadata and crawl routes.

## Content status
The category names, copy, and visual brand are concept-stage direction, not final client-approved identity. Existing demo photos are retained as placeholders. Replace them with Thekiso’s approved/licensed images and add final contact details and domain before launch.
