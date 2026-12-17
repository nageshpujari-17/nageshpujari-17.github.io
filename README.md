# Nagesh Pujari: portfolio

My portfolio website, built with React, TypeScript and Vite.

Live at https://nageshpujari-17.github.io

## Run it locally

```bash
npm install
npm run dev
```

## Where things are

- `src/data`: all the content, including projects, experience, skills and contact details
- `src/components`: one component for each part of the page
- `src/styles.css`: colours, layout, and light and dark themes
- `public`: photo and resume

To add a project, add an entry to `src/data/projects.ts` and a drawing for it in `src/components/projectArt.tsx`.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages, using `.github/workflows/deploy.yml`.
