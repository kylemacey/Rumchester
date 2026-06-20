# Rumchester

A static React/Tailwind landing page for Rumchester, Rochester, NY's rum group.

## Local Development

```bash
npm install
npm run dev
```

## Editing Content

- Site copy and links live in `src/content/site.ts`.
- Events are served from `public/data/events.json`.
- Images live in `public/assets/` and are referenced from `src/content/site.ts` or `public/data/events.json`.

Event objects use this shape:

```json
{
  "title": "Event title",
  "description": "Short public description.",
  "startTime": "2026-08-14T19:00:00-04:00",
  "image": "assets/gallery-map.svg",
  "location": "Rochester, NY"
}
```

## Deployment

GitHub Pages deploys automatically from `main` using `.github/workflows/deploy.yml`.
