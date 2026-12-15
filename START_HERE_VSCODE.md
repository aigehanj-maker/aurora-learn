# Aurora Learn — VS Code setup (Phase 02)

මෙම ZIP එකේ **complete editable React + Vite source code** තියෙනවා. ඔබේ website එකේ පවතින 14 learning pages, Supabase Student/Admin authentication pages, Admin grades/subjects pages, styles, images, configuration files සහ SQL migration ඇතුළත් වෙනවා.

## Windows beginner setup

1. ZIP එක download කර **Right-click → Extract All** කරන්න.
2. **Visual Studio Code** open කරන්න.
3. **File → Open Folder** → extract කළ `aurora-learn` folder එක තෝරන්න. එහි `package.json` සහ `src` directory එක පෙනෙන්න ඕනේ.
4. **Terminal → New Terminal** click කරන්න.
5. Node.js **22.12+** (or 24.x) දැනට install කර නොමැති නම් https://nodejs.org/ වෙතින් LTS version එක install කරන්න. Install කළ පසු VS Code close/reopen කරන්න.
6. Terminal එකේ පහත commands එකින් එක run කරන්න (Windows PowerShell වල `npm.cmd`):

   ```powershell
   node --version
   npm.cmd install
   npm.cmd run dev
   ```

7. Terminal එකේ පෙන්වන local URL එක open කරන්න (සාමාන්‍යයෙන් **http://localhost:5173/**).
8. Development server එක නවත්වන්න ඕනෙ නම් terminal එකේ **Ctrl+C** ඔබන්න.

## Supabase login සක්‍රිය කරන්න

**Cloud login එක බලන්න** ඕනේ නම් `aurora-learn` folder එකේ `.env.local` නමින් අලුත් file එකක් හදලා මෙවැනි entries දෙක යොදන්න:

```dotenv
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

`YOUR-*` කොටස් ඔබගේ Supabase **Project URL** සහ **Publishable Key** වලින් replace කරන්න. මේ values chat එකට paste කරන්න අවශ්‍ය නැහැ. Environment file එක change කළාට පසුව local development server එක restart කරන්න.

**IMPORTANT:** `.env.local` GitHub upload නොකරන්න! `service_role`/`sb_secret` keys, database password, AI provider API keys `VITE_*` ලෙස යොදන්න එපා.

ඔබ දැනට Phase 02 SQL migration run කර `profiles`, `grades`, `subjects` tables තුනම තහවුරු කරලා තියෙන නිසා නැවත SQL run කරන්න අවශ්‍ය නැහැ.

## Verify the project

```powershell
npm.cmd run build
npm.cmd run test
```

Build එක සාර්ථක වුණොත් `dist` folder එක හැදේ. `dist` folder එක GitHub source repo එකට upload කිරීම අවශ්‍ය නැහැ.

## What to edit

| Item | File/folder |
| --- | --- |
| Main React app/routes | `src/App.tsx` |
| Premium UI theme/styles | `src/App.css`, `src/index.css`, `src/styles/tokens.css` |
| Student login & registration | `src/pages/AccountPage.tsx` |
| Student dashboard | `src/pages/StudentPortalPage.tsx` |
| Admin dashboard + grade/subject management | `src/pages/AdminDashboardPage.tsx` |
| Supabase authentication/data client | `src/auth/` |
| Learning UI pages | `src/pages/` |
| Main navigation | `src/components/layout/AppShell.tsx`, `src/config/navigation.ts` |
| Vercel deploy settings | `vercel.json` |
| Database migration | `supabase/migrations/20261215_phase02_auth_curriculum.sql` |

## How to publish updates

Your GitHub repository: https://github.com/aigehanj-maker/aurora-learn

The repository was previously checked and was **empty**. After testing the app locally, upload/commit the source files from this folder to GitHub. Do not upload `.env.local`, `node_modules`, `.vercel`, or `dist`.

Vercel Dashboard → existing `aurora-learn` project → **Settings → Git** → connect that repository. Confirm the correct existing project and deployment environment first. Production URL: https://aurora-learn-nine.vercel.app/

Vercel environment variables for the new Phase 02 build:

- `VITE_SUPABASE_URL` → Supabase Project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` → Supabase publishable key

These values must be set in the **Production** environment before the next build. Environment variables alone do not update the code: deploy Phase 02 source.

## Project status / limitations

- Existing 14-page artistic UI is included; **Phase 02 code is included but was not verified with a full production build in this environment**.
- Phase 02 provides Supabase email/password login and basic admin/student catalogue workflows; test with sample accounts before real use.
- AI infographic generation, actual PDF processing/cloud uploads, permanent quiz/progress storage are **not implemented** yet. UI previews may still appear.
- Do not store real student information until account permissions, privacy requirements, and security are verified.

For more details read `PHASE_02_SETUP_BEGINNER.md` and `PHASE_02_CHANGELOG.md`.
