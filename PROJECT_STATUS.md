# PROJECT_STATUS.md — Aurora Learn

**Current Phase:** Phase 01.1 — Public Vercel Deployment Preparation  
**Status:** Deployment configuration prepared; publication requires the project owner to sign into Vercel

## Phase 01 Checklist

| Area | Status | Notes |
| --- | --- | --- |
| Vite + React + TypeScript + Tailwind v4 setup | Done | Configured with `@/` alias and clean build |
| Aurora Design Tokens (Dark & Light Modes) | Done | `#0B1020`, `#151B30`, `#7C3AED`, `#22D3EE`, `#EC4899`, `#FBBF24` & Light Pastels |
| Typography (`Space Grotesk`, `Plus Jakarta Sans`, `Noto Sans Sinhala`) | Done | Loaded via Google Fonts and verified in Settings |
| Custom 3D-Style SVG Educational Illustrations | Done | Hero studio, floating books, prism, compass target, neural core |
| Reusable UI Components (`Button`, `GlassCard`, `Badge`, `Dialog`, `Tabs`, `Switch`, `Slider`, `Progress`) | Done | Accessible Radix/shadcn-style primitives |
| All 14 Studio Pages | Done | Built, dynamic, and starting with an empty content library |
| Responsive Navigation (Desktop Sidebar + Mobile Bottom Nav + Drawer) | Done | Supports desktop, laptop, tablet, and mobile |
| Reduced Motion & High Contrast | Done | Respects `prefers-reduced-motion` + manual toggle |
| Documentation (`README.md`, `PROJECT_STATUS.md`) | Done | Created in project root |

## Explicitly Deferred to Phase 02+ (Not Connected Yet)

- Backend database & cloud/local persistent storage API
- Document parsing, PDF text extraction, and semantic indexing
- Live AI provider connections (Gemini, OpenAI, Anthropic, Ollama, Custom)
- Real-time AI Teacher chat & voice synthesis audio playback
- Automated generation of Short Notes, Flashcards, Practice Questions, Diagrams, and Exam Grading

## Phase 01.1 — Audit and Deployment Fixes (2026-12-13)

- Reviewed the supplied React + Vite frontend source before changing it; all existing pages and client-side flows retained.
- Corrected `package.json` build command: removed unsupported TypeScript `--singleThreaded` flag.
- Declared supported Node.js versions `^22.12.0 || ^24.0.0 || >=26.0.0` because this project's Vitest dependency requires Node 22 or newer.
- Retained existing `vercel.json` SPA rewrites and security-related headers.
- Added a discoverable site favicon and meta description in `index.html`.
- Added [`DEPLOY_PUBLIC_NOW.md`](./DEPLOY_PUBLIC_NOW.md) with step-by-step Windows instructions.

**Important limitations:** Source includes UI previews, browser-memory-only subject/document creation,
PDF metadata staging but no PDF text extraction, real AI generation, cloud database,
account authentication, or permission-protected admin pages. A Vercel deployment
will make this frontend available publicly but will not add those capabilities.

**Validation:** A TypeScript 5.8 compatibility check passed locally. Full npm build/test
was not executable in the Linux review container because the uploaded `node_modules`
contains Windows-native platform packages, and the container has no npm registry
network access. Run `npm.cmd install`, `npm.cmd run build`, and `npm.cmd run test`
on a machine with internet before public release. Vercel performs a fresh installation.
