# ARFAT ALKAMLI — Professional Portfolio

A bilingual (Arabic RTL / English LTR) professional portfolio for **Arfat Abdullah Hussein AlKamli**, focused on cybersecurity, defensive security, networks, software engineering, and technical research.

**Live site:** [https://arfat-phi.vercel.app](https://arfat-phi.vercel.app)

## Stack
- **Next.js 15** (App Router)
- **React 19** & **TypeScript 5**
- **Tailwind CSS 3** + scoped institutional CSS (`SiteShell.css` & per-route themes)
- **Typography:** `IBM Plex Sans Arabic` & `JetBrains Mono` via `next/font/google`
- **Icons:** `lucide-react`

## Key Routes (Arabic `/ar/...` & English `/en/...`)
- `/` — Flagship homepage (hero, snapshot, focus areas, 3 featured projects, skills & credentials showcase, connect banner)
- `/about` — Academic journey, leadership, and profile tabs
- `/cv` — Printable engineering CV
- `/skills` — Interactive bilingual skills directory
- `/projects` & `/projects/[slug]` — Project archive and detailed case studies
- `/labs` — Applied security labs directory
- `/research` — Independent research proposals & ORCID profile
- `/credentials` & `/credentials/[slug]` — Verified digital badges & workshop certificates
- `/organizations/edunivora` — EduNivora initiative
- `/contact` — Contact channels and Google-verified contact form

## Run Locally
```bash
npm install
npm run dev
```

## Validation
```bash
npm run typecheck
npm run build
```

## Deploy
Connected to Vercel with the **Next.js** framework preset (root directory `.`, production branch `portfolio`). Pushes to `portfolio` trigger production deployment automatically.
