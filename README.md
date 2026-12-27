# MovieStore

A responsive, dark cinematic movie discovery storefront built with React and Vite. The starter is designed to work in modern desktop and mobile browsers and can be extended into an installable PWA/native apps.

## Included in this MVP

- Responsive home page with featured title
- Movie grid, search, genre filters
- Movie detail modal
- Local watchlist (session state)
- Free and premium catalogue labels
- Premium upsell section
- Responsive mobile navigation

## Run locally

1. Install Node.js 20 or newer.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Publish to GitHub

Create a new empty repository on GitHub, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Build MovieStore MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/moviestore.git
git push -u origin main
```

You can deploy the repository with Vercel, Netlify, or GitHub Pages (configure the Vite base path if using a project Pages URL).

## Important before public launch

This is a front-end prototype. The movie artwork and catalogue entries are demonstration content, not a licensed film catalogue. Do not publish or enable movie downloads until you have distribution rights and authorized media files.

Recommended production work:
1. Backend API, database, authentication and user profiles.
2. Admin dashboard to manage film metadata, artwork, licensing windows and authorized media URLs.
3. Secure object storage/CDN with expiring download links and access checks.
4. Payment provider integration for premium access, with server-side entitlement validation.
5. DRM / download protection where required by distribution agreements.
6. Privacy policy, terms, age ratings, content moderation and regional rights controls.
7. PWA manifest/service worker, then app-store packaging if desired.

## Suggested architecture for the next version

- Frontend: React + Vite (this project)
- Backend: Node.js API
- Database: PostgreSQL
- Media: object storage + CDN
- Payments: a provider available in launch markets
- Auth: secure session-based authentication
