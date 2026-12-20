# Faiza Ahmed – Portfolio (Next.js 14 + React + TypeScript)

Stack (same as the Smart Salon portfolio): Next.js 14, React 18, TypeScript, Framer Motion, lucide-react, global CSS.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
```

## Edit content
Everything editable is in `src/data/content.ts`:
- `PHOTOS`: copy photos into `public/photos/` and set e.g. `hero: '/photos/hero.jpg'`. Empty = placeholder frame.
- `SOCIALS`: paste the real Instagram / Facebook URLs. Empty = "link coming soon".
- `ROLES`, `SKILLS`, `EMAIL`.
Reflection text is in `src/data/reflection.json`.

## Upload to GitHub
1. Create a new empty repository on github.com.
2. Upload everything inside this folder (not `node_modules` or `.next`) using **Add file → Upload files**, then commit.

## Deploy on Vercel
1. vercel.com → log in with GitHub → **Add New → Project** → import the repository.
2. Framework Preset is detected automatically as **Next.js**. Click **Deploy**.
3. You get a link like `faiza-portfolio.vercel.app` that opens on phones. Each GitHub commit redeploys automatically.
