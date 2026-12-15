# Publish Aurora Learn with a Public Link — Beginner Guide

**Status:** Phase 01 frontend source is ready to upload; **a public URL does not exist until you deploy it using your Vercel account**. Your public URL will look like `https://<your-project-name>.vercel.app`, but its exact address is assigned by Vercel. This is a preview of the UI, not a completed AI-powered backend.

## Option A: Deploy from Windows PowerShell (simplest for an existing ZIP)

1. Download the provided **clean** ZIP, right-click it, and choose **Extract All**.
2. Open the extracted `aurora-learn` folder. It should contain `package.json`, `src`, and `vercel.json` together at the top level. **Do not** open a parent folder that does not have `package.json`.
3. In File Explorer, click the address bar, type `powershell`, and press Enter. PowerShell opens in the correct folder.
4. Verify Node.js and npm are installed. For this project use Node.js **22.12+ (22.x)** or **24.x** (Node.js 22 LTS is suitable):
   ```powershell
   node --version
   npm.cmd --version
   ```
   If `node` is not recognized, install a supported Node.js version from https://nodejs.org/ and open a **new** PowerShell window.
5. Install the project dependencies and verify the app:
   ```powershell
   npm.cmd install
   npm.cmd run build
   npm.cmd run test
   ```
   The build should finish with no errors. If an old project's `node_modules` directory was copied from another computer and causes issues, delete that directory and run `npm.cmd install` again. Do not delete `src`, `public`, or `package.json`.
6. Sign in to Vercel securely:
   ```powershell
   npx.cmd vercel login
   ```
   Follow the browser authentication steps. **Never paste passwords, sign-in codes, API keys, or Vercel tokens into a chat.**
7. Publish to production:
   ```powershell
   npx.cmd vercel --prod
   ```
   For your **first** deployment, follow these choices when prompted:
   - *Set up and deploy?* → `Y`
   - *Which scope?* → your Vercel account
   - *Link to existing project?* → `N` if you do not already have a Vercel project
   - *Project name?* → `aurora-learn` or another available name
   - *In which directory is your code located?* → `./` (press Enter)
   - Keep the detected **Vite** settings; Vercel uses `npm run build`, builds into `dist`, and follows the `vercel.json` SPA rewrites.
8. When Vercel reports a successful deployment, copy the resulting **`https://...vercel.app`** URL. Open it in a private/incognito browser window or on a second device.

## Check your public site

- Home dashboard opens, no blank screen.
- Sidebar / mobile navigation works.
- Test the direct link `<your-vercel-url>/classroom` in a new tab; it should load, not show 404.
- Create a subject in Content Management Studio. This data lives only **in your current browser memory**, not in a shared database. Refreshing may reset it. A visitor on another phone will not see your local content.
- **Do not use this preview for real student records or private textbooks.** It has no secure admin/student access separation yet.

## Updating your site later

From the same project directory, after saving future changes:
```powershell
npm.cmd run build
npx.cmd vercel --prod
```

## Option B: GitHub + Vercel (better long-term)

1. Create a repository at https://github.com/new.
2. Upload the **project source files** to the repository, keeping `package.json`, `src`, `public`, and `vercel.json` in the repository's root. Never upload `.env` files, `node_modules`, or private textbooks.
3. Visit https://vercel.com/new, connect your GitHub account, and import the repository.
4. Check: **Framework: Vite; Root: `./`; Build: `npm run build`; Output: `dist`**. Then click **Deploy**.
5. Future commits to the production branch can automatically rebuild and publish the site.

## Troubleshooting

- **`node` command not found**: Install Node.js 22.12+ or 24.x and restart the terminal.
- **Build error `Unknown build option --singleThreaded`**: You are still using the *old* ZIP; use the corrected `package.json` from this ZIP.
- **Vercel 404 on a link like `/notes`**: Make sure `vercel.json` is at the project root.
- **Blank screen**: Check the Vercel build logs and your browser developer console; do not assume deployment succeeded.
- **I need a link right now**: The URL can only be issued by Vercel after you authenticate and deploy the project. It cannot be pre-generated locally or guessed.

### The files responsible for deployment

- `package.json` — dependency list and build command.
- `vercel.json` — Vite build configuration and client-side route fallback.
- `.vercelignore` — excludes local secrets and unneeded files.
- `index.html` — app title, favicon, and root HTML.
- `src/App.tsx` — existing page router (preserved).

For details, see `DEPLOYMENT_GUIDE.md` and `PROJECT_STATUS.md`.
