# Indielab Landing Page

A premium, responsive landing page for Indielab built with React, TypeScript, Tailwind CSS, and Three.js.

## Features

- Interactive Three.js network scene with mobile and reduced-motion fallbacks
- Responsive premium layout
- Light and dark themes
- Scroll reveal and viewport-triggered metrics
- Semantic HTML and accessible controls
- SEO metadata
- No image assets or stock photography required

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Customize

- Page content: `src/App.tsx`
- 3D print gallery: add photos to `src/assets/prints/`, details in `src/data/prints.ts`. The labelled sample renders in `samples/` show only while there are no photos.
- Blog: articles in `src/posts/`, list and steps for adding one in `src/data/posts.ts`
- Booking (Cal.com account): `BOOKING_PATH` in `src/lib/booking.ts`
- Three.js scene: `src/components/ThreeScene.tsx`
- Design system and responsive styles: `src/index.css`
- SEO metadata: `index.html`

## Node.js

Use Node.js 20.19+ (or a newer supported LTS release) for the included Vite setup.
