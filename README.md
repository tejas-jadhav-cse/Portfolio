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

## Make it yours

All text, links, skills, numbers, experience and projects are in **`src/content.ts`**.
Anything in `[square brackets]` is a placeholder.

| What | Where |
| --- | --- |
| Your CV | replace `public/cv.pdf` (keep the name) |
| Your photo | add `public/me.jpg` (portrait, about 4:5) |
| Photos in the drifting strip | add to `public/moments/`, then set `image` under `moments` |
| Project images | add to `public/projects/`, then set `image: "/projects/name.jpg"` |
| Accent colour | `accent` in `src/content.ts` |

- **Numbers:** replace `null` with a real number and it counts up on screen.
- **Projects:** copy a block to add one. Filters are built from `category`, the page address
  from `slug`, and the first three with `featured: true` appear on Home.
- **Case studies:** each project has `role`, `outcome`, `sections` and `decisions`. Replace the
  `...exampleStudy` line in a project with your own. Use only real results.
- **Think, design, build:** the text for that section on Home is under `process`.
- **Toolbar:** visitors can press `I` to inspect how the page is built, `N` to pin a note
  that they can send you, and `Esc` to go back.

## Put it online with Vercel

First check that it builds:

```powershell
npm run build
```

### Option 1: through GitHub (recommended, redeploys on every push)

1. Create an empty repository on github.com.
2. In this folder, run these one at a time, using your own repository address:

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "Portfolio"
```

```powershell
git branch -M main
```

```powershell
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
```

```powershell
git push -u origin main
```

3. Sign in at vercel.com with GitHub, choose **Add New → Project**, import the repository,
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
- **On your phone:** tap Download CV, Email and WhatsApp once to confirm they behave as expected.
