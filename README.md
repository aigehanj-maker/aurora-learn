> **Open `START_HERE_VSCODE.md` first for the current Phase 02 editable source and Windows VS Code instructions.**

# Aurora Learn — AI Learning Studio

> **Phase 01 — Premium Artistic UI**
> An artistic, responsive, Aurora Glassmorphism educational studio interface built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui primitives, Lucide icons, Motion for React, and custom 3D-style SVG illustrations.

## What Is Included in Phase 01

- **14 Complete Studio Pages**
  - `01` **Home Dashboard** — Illustrated hero banner, dynamic subject cards, learning spaces, continue learning, visual resource gallery, recent lessons, progress overview, and quick actions
  - `02` **My Lessons** — Dynamic subject and chapter organizer starting with an empty library
  - `03` **AI Classroom** — Interactive digital whiteboard, collapsible lesson navigation, animated voice waveform UI, floating playback controls, Ask Teacher panel (offline preview), lesson timeline, source references, and fullscreen mode
  - `04` **Smart Whiteboard** — Full creative drawing canvas (pen, highlighter, shapes, eraser, undo, background grids, PNG export)
  - `05` **Knowledge Library** — Searchable document archive populated dynamically from Content Studio
  - `06` **Visual Learning Studio** — Categorized gallery for diagrams, mind maps, infographics, and 3D concept cards
  - `07` **Short Notes** — Bilingual English + සිංහල (`Noto Sans Sinhala`) revision cards
  - `08` **Flashcards** — Interactive flip-card decks
  - `09` **Practice Center** — Practice mode blueprints (`Recall`, `Conceptual`, `Timed Drill`)
  - `10` **Examinations** — Mock exam blueprint planner
  - `11` **Learning Progress** — Honest live telemetry derived from your dynamic library (starts at zero)
  - `12` **Content Management Studio** — Drag-and-drop file staging, subject/chapter manager, document library, Markdown editor, JSON schema preview, processing pipeline timeline, version history, and draft/publish controls
  - `13` **AI Integration Settings** — Provider selection, offline status indicator, model tuning controls, queued auto-generation rules, usage counters, and privacy controls (no API key required)
  - `14` **Application Settings** — Dark (`#0B1020`) & Light (`#F8FAFC`) themes, Aurora intensity, reduced-motion accessibility, compact sidebar preference, and live typography preview

## Design Principles

- **Zero Hardcoded Curriculum**: No Grade 6, Grade 7, or sample subjects/chapters are hardcoded. The library starts empty and grows dynamically from what you create.
- **Honest Offline Preview**: Unfinished AI and backend features are clearly labeled (`Phase 01 Preview` / `Phase 02+`), with no simulated AI answers or fake telemetry.
- **Responsive Across All Screens**: Collapsible sidebar on desktop/laptop, floating mobile bottom navigation bar with an "All 14" drawer on tablet/mobile.
- **Accessible by Default**: High-contrast Dark and Light palettes, keyboard focus rings, and full support for system or manual reduced-motion preferences.

## Publish this existing project (Phase 01.1)

Start with [`DEPLOY_PUBLIC_NOW.md`](./DEPLOY_PUBLIC_NOW.md) for simple Windows + Vercel instructions.
The build script has been corrected to `tsc -b && vite build` for the installed TypeScript version.
**This is a public frontend preview, not yet an authenticated student/admin platform.**

## Running Locally

```powershell
# In Windows PowerShell (use npm.cmd)
npm.cmd install
npm.cmd run dev
```

Build for production:

```powershell
npm.cmd run build
```
