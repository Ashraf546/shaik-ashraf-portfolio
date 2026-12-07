# Shaik Ashraf — Portfolio

Personal site for Shaik Ashraf, Full Stack Developer. Content comes from the résumé. The visual direction follows a quiet, paper-and-ink portfolio: one scrolling page, an ID card, a skill grid, project panels, and a timeline.

## Stack

- **Next.js 15** (App Router) with **React 19** and TypeScript
- **Tailwind CSS 4** plus custom CSS for the layout
- **Lenis** for smooth scrolling

Next.js is the React setup that fits Vercel. The same React components run locally and in production, and Vercel builds the site without a separate server config.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm start
```

## Put it on GitHub, then Vercel

1. Create an empty repository on GitHub (no README, so it does not conflict).
2. In this folder:

```bash
git init
git add .
git commit -m "Add personal portfolio site"
git branch -M main
git remote add origin https://github.com/Ashraf546/shaik-ashraf-portfolio.git
git push -u origin main
```

3. On [vercel.com/new](https://vercel.com/new), import that repository.
4. Framework preset: **Next.js**. Leave the build command as `next build` and the output as the default.
5. Deploy. Later pushes to `main` redeploy automatically.

The GitHub link on the site is `https://github.com/Ashraf546`.

The résumé does not include a LinkedIn URL, so the site does not invent one. Add it in `src/lib/data.ts` when you have the link.

## Talking-video hero

Intro playback is paused on the site. The transparent WebM and captions remain
in `public/hero/` for when playback is restored.

## Résumé

`public/Shaik_Ashraf_Resume_Portfolio.pdf` is the file behind the Résumé download.
