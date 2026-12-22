# BTA GlobalX

A React and Vite website for BTA GlobalX events, executive training, co-marketing, testimonials, and mission content.

## Local development

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Verification

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Deployment

The app is configured for Vercel as a Vite single-page application. Vercel should use:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
