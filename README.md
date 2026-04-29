# Portfolio Website Generator

This is a personal portfolio site built with Next.js. Use the instructions below to run locally, push to GitHub, and deploy to Vercel so you can link it from your resume.

## Run locally

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

Visit http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Prepare repository & push (example)

```bash
git init
git add .
git commit -m "chore: initial commit"
# create repo on GitHub (replace <user> and <repo>)
gh repo create <user>/<repo> --public --source=. --remote=origin --push
# or manually create a repo on github.com and then:
# git remote add origin https://github.com/<user>/<repo>.git
# git branch -M main
# git push -u origin main
```

## Deploy to Vercel (recommended)

1. Sign in to Vercel and choose "Add New Project" → "Import from Git Repository".
2. Select the GitHub repo you pushed above.
3. Vercel should auto-detect `Next.js`. Accept defaults and deploy.
4. After deployment, copy the public URL (e.g. `https://your-username.vercel.app`) and use it on your resume.

Troubleshooting:
- If build fails, check the Vercel build logs and ensure Node version matches. You can set `NODE_VERSION` or `engines` in `package.json`.

## Resume blurb (copy-ready)

Live demo: https://your-username.vercel.app — Personal portfolio built with Next.js, featuring projects, skills, and contact info.

Replace `https://your-username.vercel.app` with your real deployment URL.
