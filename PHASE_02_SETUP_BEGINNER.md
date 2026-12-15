# Aurora Learn — Phase 02: Beginner Setup Guide

## What is complete in this ZIP?

- Keeps **all 14 original learning pages**, responsive styling, and local creative tools.
- Adds a Supabase-powered **Student / Admin email + password sign-in** screen.
- Adds **Student Dashboard** showing cloud grades and subjects (read-only).
- Adds **Admin Dashboard** with Create / Rename / Delete grades and subjects.
- Adds a PostgreSQL **Row Level Security** migration. Students cannot write to the cloud curriculum, and browser requests cannot grant admin roles.
- Keeps original Content Studio as a **local preview**; it is NOT synchronized into the new database.
- Does NOT implement real AI generation, PDF cloud storage, quiz persistence, or progress persistence yet.

**Important:** No real cloud service has been created from this ZIP. No admin user has been promoted. Do not upload real student personal data until you have tested the security and decided the school/guardian privacy requirements.

## Step 1: Open the new project

1. Download and extract `aurora-learn-phase02-source.zip`.
2. Open its `aurora-learn` folder. You should see `package.json` and `src`.
3. This ZIP intentionally does not contain `node_modules` (those are installed per computer).

## Step 2: Create Supabase database (browser only)

1. Go to https://supabase.com/dashboard and sign in.
2. Click **New project**. Choose a name such as `aurora-learn`, select a region and set a **strong database password**. Keep that password private.
3. Wait for the project status to become healthy.
4. In Supabase go to **SQL Editor** -> **New query**.
5. Open `supabase/migrations/20261215_phase02_auth_curriculum.sql` in a text editor, copy the **entire SQL**, paste in SQL Editor and click **Run**. Do not skip this step.
6. Go to **Authentication** -> **Providers**. Keep Email login enabled. For a first test, leave **Confirm email** enabled.
7. Under **Authentication** -> **URL Configuration**, set **Site URL** to `https://aurora-learn-nine.vercel.app/`, and add it under permitted Redirect URLs if needed. For a test deployment with a different domain, use the exact domain instead.

## Step 3: Obtain the PUBLIC project settings

In Supabase **Project Settings -> API / API Keys**, copy:

- **Project URL**: `https://your-project.supabase.co`
- **Publishable key** (`sb_publishable_...`; older projects may label it `anon public`).

The public project URL and publishable key are okay in frontend config **only when RLS is enabled**. Do NOT use a `service_role`, `secret`, or database password in frontend environment variables.

## Step 4: Configure Vercel

1. Go to https://vercel.com/dashboard.
2. Open your existing `aurora-learn` project.
3. Click **Settings -> Environment Variables**.
4. Add:

| Name | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable key |

5. Select **Production** (and Preview as needed). Save. **Never add passwords or service-role keys.**
6. A **new deployment** must be built using the new Phase 02 source, since Vite reads these variables during the build. Clicking Redeploy on an *old Phase 01 deployment* will only rebuild old source code.

## Step 5: Upload changed source (without typing commands)

Your previous project was created using Vercel's drop-upload method. The easiest repeatable update path is to connect a GitHub repository to the existing Vercel project:

1. Sign in to GitHub and create a new **private repository** named `aurora-learn`.
2. Upload the **contents** of the extracted `aurora-learn` folder (not the ZIP). Make sure it includes `package.json`, `src/`, `public/`, `vercel.json`, and `package-lock.json`. Do not upload `.env.local`, `.vercel/`, or `node_modules/`.
3. In Vercel open the **existing** `aurora-learn` project -> **Settings -> Git**, and connect the GitHub repository if Vercel offers this option. If the existing drop project cannot link Git, use **Add New -> Project -> Import Git Repository** and confirm the new URL before sharing it.
4. Framework = **Vite**, Root directory = `./`, Build command = `npm run build`, Output directory = `dist`.
5. Deploy. Under **Deployments**, confirm **READY**. Test sign-in and both roles.

If you prefer PowerShell, run these in the project folder after installing Node.js 22 or 24:

```powershell
npm.cmd install
npm.cmd run build
npm.cmd run test
npx.cmd vercel login
npx.cmd vercel --prod
```

When asked, link the **existing `aurora-learn` project**, not a new one.

## Step 6: Register the first account and assign admin

1. Open the Phase 02 website and use **Register** with your own email and a strong password.
2. If email confirmation is enabled, click the email confirmation link. Return to the website and **Sign in**.
3. The account will initially have the role **student**. This is intentional.
4. In Supabase SQL Editor run the following (replace with your actual email; **do not send it to this chat**):

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'YOUR-ADMIN-EMAIL@example.com');
```

5. Sign out and sign back in. The **Admin Dashboard** will appear.
6. Create Grade 6 and a subject such as Science. Sign out; create another student test account. Confirm the student can **read** the grade but cannot access the Admin Dashboard. RLS protects the database even if someone manipulates the browser UI.

## Troubleshooting

- **Old Phase 01 page still shown:** You deployed the old ZIP or didn't configure/redeploy environment variables.
- **Supabase sign-in page does not appear:** `VITE_SUPABASE_URL` or `VITE_SUPABASE_PUBLISHABLE_KEY` missing from the new production build. Check spelling and rebuild.
- **404 on grades/profiles:** Run the migration in SQL Editor and ensure you're targeting the right Supabase project.
- **Email not received:** Check Supabase Authentication settings and email provider limits, check spam, or set up email delivery. Avoid disabling verification for real users without assessing the risk.
- **You are still a student after promotion:** Sign out and sign back in.
- **Vercel build fails:** Inspect Deployment -> Build Logs. Use a clean `npm install` on the target platform and check Node.js version.
- **Subjects in Content Studio don't appear in cloud dashboard:** Expected in Phase 02. The old studio is browser-only until a future data-sync phase.

## Security notes

- Only **public** Supabase credentials should be placed in Vite environment variables.
- Roles come from protected database records, never from editable sign-up metadata.
- RLS policies restrict writes to admin accounts. A hidden button alone is not a security boundary.
- Sessions are scoped to the browser tab using `sessionStorage`. Logging out removes local tokens; the app also asks Supabase to revoke the session when online.
- The lightweight HTTP adapter should be reviewed before full production use. Add rate limiting, consent/privacy process and mature audit/monitoring before real student onboarding.

## Exact important files

- `src/auth/cloud.ts` — HTTP client for Supabase Auth + curriculum
- `src/auth/AuthContext.tsx` — sign-in, registration, session lifecycle
- `src/pages/AccountPage.tsx` — login UI
- `src/pages/AdminDashboardPage.tsx` — grades and subjects CRUD
- `src/pages/StudentPortalPage.tsx` — student portal
- `supabase/migrations/20261215_phase02_auth_curriculum.sql` — secure schema and policies
- `src/App.tsx` — auth gate and role-safe routing
- `src/components/layout/AppShell.tsx` — dashboard buttons and sign-out
- `.env.example` — example public environment variables

## Useful official references

- https://supabase.com/docs/guides/auth/passwords
- https://supabase.com/docs/guides/auth/managing-user-data
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://vercel.com/docs/projects/environment-variables
