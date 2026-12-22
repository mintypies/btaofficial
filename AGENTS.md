# Agent Guidance

This is a React 19 + TypeScript + Vite application.

## Working rules

- Make surgical changes and preserve existing behavior.
- Use existing components, routes, data models, and styling patterns.
- Keep all route names and navigation paths consistent with `src/utils/btaLogic.ts`.
- Use public assets under `public/` for stable route-independent URLs.
- Do not commit secrets or `.env` files.
- Do not add GitHub-specific instruction files or duplicate agent instruction files.

## Commands

```bash
npm install
npm run lint
npm test
npm run build
npm run dev
```

For Vercel, the build output is `dist`.
