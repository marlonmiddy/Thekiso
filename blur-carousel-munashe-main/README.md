# THEKISO MOKHELE — Portfolio Experience

A tailored photographer portfolio built **on top of the original Dither Blur WebGL carousel**. The original Three.js scene, shaders, blur/dither pipeline, card-buffer logic, pointer trail, and tuning panel remain the engine. This project extends the existing app with portfolio branding, clickable carousel cards, category collections, dedicated routes, responsive editorial pages, metadata, and navigation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What changed

- The root landing page is now Thekiso’s immersive Dither Blur portfolio experience.
- Carousel card clicks open the category assigned to that card; the original click-to-focus motion remains in the engine.
- Five portfolio collections: `/work/portraits`, `/work/fashion`, `/work/culture`, `/work/campaigns`, `/work/experiments`.
- Portfolio index at `/work`, editorial About at `/about`, and Contact at `/contact`.
- The category and carousel mapping lives in `lib/thekiso.js`; carousel labels and the source image list live in `gl/config.js`.
- Updated site framing, typography, colors, mobile styling, navigation, accessibility labels, and SEO metadata.
- The original Dither Blur code and MIT license are retained. The carousel’s only behavioral extension is the optional `onCardClick` callback, which the site uses for routing.

## Replace the concept imagery

Current carousel and portfolio imagery is inherited from the original Dither Blur demo and is not licensed for reuse by this project. Replace those files with Thekiso’s approved images before publishing commercially.

Update the carousel image paths in `gl/config.js` (`IMAGES`) and collection image paths in `lib/thekiso.js` (`CATEGORIES`). Keep `IMAGES` and `PROJECTS` the same length and order. `CATEGORY_BY_CARD` maps each carousel slot to a category slug.

## Brand / content notes

This is a presentation concept: the brand line, biography, collection descriptions, and visual direction are provisional pending client discovery. The Contact page is a placeholder until approved contact details are provided. The `metadataBase` in `app/layout.js` should be updated to the final domain before production.

## Original engine

Dither Blur is a WebGL carousel where cards ride a vertical helix and dissolve into ordered dither over directional blur. The engine documentation and original technical explanation remain in this README’s upstream project history and in the `gl/` source. Press `g` in the running experience to open its tuning panel.
\nBefore deployment, replace `your-final-domain.com` in `app/sitemap.js` and `app/robots.js` with the approved domain.\n