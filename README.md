# Indielab Landing Page

A premium, responsive landing page for Indielab built with React, TypeScript, and Tailwind CSS.

## Features

- Isometric SVG illustrations that follow the light and dark themes and respect reduced motion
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
- Booking (Cal.com account): `BOOKING_PATH` in `src/lib/booking.ts`
- Isometric illustrations: `src/components/Isometric.tsx`
- Design system and responsive styles: `src/index.css`
- SEO metadata: `index.html`

## Node.js

Use Node.js 20.19+ (or a newer supported LTS release) for the included Vite setup.
