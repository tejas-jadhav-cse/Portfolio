# Portfolio

Next.js, TypeScript, Tailwind CSS, Motion and Lenis.

## Run it on your computer

```powershell
npm install
```

```powershell
npm run dev
```

Then open the address it prints (usually http://localhost:3000).

## Change the words, jobs and projects

Every word on the site is in **`src/content.ts`**.

| What | Where |
| --- | --- |
| Resume | replace `public/cv.pdf` (keep the name) |
| Your picture on About | replace `public/me.webp`, or change `photo` |
| Event, festival and campus photos | `public/moments/`, then `moments` and `education.image` |
| Project screenshots | `public/projects/`, then `image` and `gallery` of the project |
| Jobs, wins, skills, hobbies | `experience`, `wins`, `skills`, `hobbies` |
| The five big things on Works | `things` (their drawings are in `src/components/Art.tsx`) |
| Live projects and case studies | `projects` (`featured: true` puts one in the card deck on Home) |
| Accent colour | `accent` |
| Small drawings (mic, pot, door...) | `src/components/Icon.tsx` |

Visitors can press `I` to inspect how the page is built, `N` to pin a note that they can
send you, and `Esc` to go back.

## Put it online with Vercel

First check that it builds:

```powershell
npm run build
```

### Option 1: through GitHub (recommended, redeploys on every push)

1. This folder is already connected to https://github.com/tejas-jadhav-cse/Portfolio.
   Commit and push your changes:

```powershell
git add .
```

```powershell
git commit -m "Redesign portfolio"
```

```powershell
git push
```

2. Sign in at vercel.com with GitHub, choose **Add New → Project**, import the repository,
   keep the detected settings and press **Deploy**.

### Option 2: straight from this folder

```powershell
npx vercel
```

```powershell
npx vercel --prod
```

## After the first deploy

- **Custom domain:** add it under the project's **Settings → Domains**, set `url` in
  `src/content.ts` to it, and deploy again.
- **LinkedIn preview:** paste your address into https://www.linkedin.com/post-inspector/
  to check the preview card, or to refresh it after changes.
- **On your phone:** tap Download me, Email and WhatsApp once to confirm they behave as expected.
