# Guillermo Balastegui, portfolio

My personal site, in English (`/`) and Spanish (`/es`). Built with Next.js and styled with the tokens of AURA, my design system.

```sh
npm install
npm run dev
```

## Changing the content

All text lives in `src/content`: `en.ts` and `es.ts` have the same shape, and `site.ts` holds the address, links and email. The certifications section appears as soon as `certifications.items` has something in it.

## Before pushing

```sh
npm run lint && npm run typecheck && npm run build
```
