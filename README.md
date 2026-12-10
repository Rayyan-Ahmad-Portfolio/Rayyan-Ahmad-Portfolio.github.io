# Rayyan Ahmad — portfolio

Next.js + Tailwind CSS + Motion (Framer Motion) + Lenis smooth scroll.

## Run it

You need Node.js (LTS) from nodejs.org. Then, in this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

All text, projects, links and the tech stack live in `src/lib/content.ts`.
Before publishing, replace `email` and `linkedin` there with your real details.

## Where things are

- `src/components/Hero.tsx` — hero with the viewer-style crosshair
- `src/components/Stack.tsx` — tech stack grid and the animated pipeline
- `src/components/Work.tsx` — project filter, cards and the case-study drawer
- `src/components/Process.tsx` — workflow steps and about
- `src/components/Contact.tsx` — copy-email, links, contact form and footer
- `src/app/globals.css` — colours, fonts and global styles

The contact form opens the visitor's email app with the message filled in.
To receive messages directly, connect it to a form service or a Next.js route handler.

## Deploy to GitHub Pages

1. Push this folder to GitHub (branch `main`).
2. On GitHub, open the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` now builds and publishes the site automatically
   (`.github/workflows/deploy.yml`). Watch progress in the Actions tab.

If the repo is named `<username>.github.io`, the site is at `https://<username>.github.io`.
Any other repo name is published at `https://<username>.github.io/<repo-name>`.
