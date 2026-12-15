# Aurora Learn — Vercel Deployment Guide (Phase 01.1)

This guide explains in plain language how to publish **Aurora Learn — AI Learning Studio** to **Vercel** so you can open it on any computer, phone, or tablet using a public `https://...vercel.app` link.

---

## What Is Already Configured for You

- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build` (`tsc -b && vite build`)
- **Output Directory:** `dist`
- **SPA Routing (`vercel.json`):** Refreshing any internal page (such as `/lessons`, `/classroom`, `/content-studio`, or `/app-settings`) automatically loads `index.html` instead of showing a 404 Not Found error.
- **Security Checks:**
  - No `.env` files or API keys are included.
  - `.gitignore` and `.vercelignore` block `.env*` files, local tokens, and test artifacts from being uploaded.
  - Only the Phase 01 frontend UI is published; AI services remain disconnected, and no private student data or textbooks are stored.

---

## Option A — Deploy with Vercel CLI (Fastest Direct Method)

1. **Install or run the Vercel CLI** inside the project folder (`aurora-learn`):
   ```powershell
   npx.cmd vercel login
   ```
   - This opens a secure Vercel sign-in page in your web browser (or gives you a confirmation link).
   - Sign in with your GitHub, GitLab, Bitbucket, or Email account directly on Vercel's website—never type passwords or secret tokens into chat.
2. **Deploy a Preview or Production URL**:
   ```powershell
   npx.cmd vercel --prod
   ```
   - When asked:
     - *Set up and deploy?* -> **Yes**
     - *Which scope?* -> Select your personal Vercel account
     - *Link to existing project?* -> **No** (first time)
     - *Project name?* -> `aurora-learn`
     - *In which directory is your code located?* -> `./`
   - Vercel builds `dist/` and prints your live public `https://...vercel.app` URL.

---

## Option B — Deploy via GitHub Repository Integration (Recommended for Automatic Updates)

1. **Create a new repository on GitHub** (for example, `aurora-learn`) at https://github.com/new.
2. **Push this project folder to GitHub** (from inside `aurora-learn` once `git` is installed):
   ```powershell
   git init
   git add .
   git commit -m "Phase 01.1: Aurora Learn Vercel deployment setup"
   git branch -M main
   git remote add origin https://github.com/<your-username>/aurora-learn.git
   git push -u origin main
   ```
3. **Connect GitHub to Vercel**:
   - Visit https://vercel.com/new and sign in.
   - Click **Continue with GitHub** and authorize Vercel to view your `aurora-learn` repository.
   - Click **Import** next to `aurora-learn`.
   - Confirm the settings (Vercel detects these automatically from `vercel.json`):
     - **Framework Preset:** `Vite`
     - **Root Directory:** `./`
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
     - **Install Command:** `npm install`
   - Click **Deploy**. After a successful deployment, Vercel shows a public URL. Deployment duration varies.

---

## How to Update the Website After Future Phases (Phase 02+)

- **If using GitHub Integration:** Simply commit and push your new changes (`git push`). Vercel automatically rebuilds and updates your live website after a successful new build.
- **If using Vercel CLI:** Run `npx.cmd vercel --prod` inside the project folder after completing your new phase.
- **Important for Phase 02+:** When you later connect real AI APIs or databases, add any secret API keys inside the **Vercel Dashboard -> Project -> Settings -> Environment Variables**, never directly in code files.
