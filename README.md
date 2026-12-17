# Dev Orbit

**AI is moving fast. Find your people.**

Dev Orbit is a student-led Pakistani university community for undergraduate and pre-university (entrance) students who are curious about AI and emerging technology—a place to ask better questions, exchange ideas across campuses, and build together without gatekeeping.

---

## Highlights

- **Bespoke Editorial Identity**: Built around crisp white (`#FFFFFF`), warm off-white surfaces (`#F6F8F4`), deep carbon ink (`#0A0B09`), and selective neon lime (`#75FF00`), paired with condensed `Barlow Condensed` display headlines and `DM Sans` body typography.
- **Moving Orbit-and-Lightning Logo**: A live SVG brand emblem with front/back orbital depth layering, an orbiting neon satellite, and a sculptural interactive hero monument that pivots orbital planes across **Explore**, **Connect**, and **Create**.
- **Built for Pakistani University & Entrance Students**: Includes quick-select and searchable autocomplete for major Pakistani universities (NUST, FAST-NUCES, LUMS, GIKI, IBA Karachi, UET Lahore, COMSATS, NED, ITU, PIEAS, QAU, Habib, and more) alongside an explicit **Entrance / Pre-University** track for FSc, A-Levels, NET/ECAT/SAT, and gap-year students.
- **Real Firebase Firestore Waitlist & Admin Export Console**:
  - Client-side and server-side validation synchronized with `firebase-blueprint.json` and `firestore.rules`.
  - Write-once public dropbox (`waitlist_signups/{emailHash}`) keyed by a deterministic SHA-256 hash of the normalized email—preventing duplicate signups atomically while restricting `get`, `list`, and `delete` strictly to verified Dev Orbit administrators.
  - Built-in **Admin Console (`/#admin` or footer `Admin` link)** protected by Firebase Google Sign-In with live search, campus/entrance filtering, formula-safe **CSV download**, **JSON download**, email list copy, and safe test-entry removal.
  - Interactive **"What are you curious about?"** topic starters and direct **"Add to my curiosity note"** actions from upcoming campus tracks.
- **Accessible & Reduced-Motion First**: Semantic landmarks, visible focus rings, `>= 44px` mobile touch targets, WCAG AA contrast, and full `prefers-reduced-motion` support across CSS, SVG, and Framer Motion (`motion/react`).

---

## Project Structure

```text
.
├── index.html                        # Entry HTML, Google Fonts (Barlow Condensed, DM Sans, JetBrains Mono), SEO metadata
├── metadata.json                     # App manifest metadata
├── firebase-blueprint.json           # Canonical Firestore entity & collection schema
├── firestore.rules                   # Hardened write-once Firestore security rules
├── firestore.rules.test.ts           # Adversarial ("Dirty Dozen") security invariant tests
├── security_spec.md                  # Security invariants & threat model documentation
├── eslint.config.mjs                 # Security rules ESLint configuration
├── vite.config.ts                    # Vite + React + Tailwind v4 configuration
└── src/
    ├── main.tsx                      # React root mount
    ├── App.tsx                       # Page layout, MotionConfig, and waitlist scroll/focus coordination
    ├── index.css                     # Tailwind v4 theme tokens, orbital keyframes, reduced-motion rules
    ├── data/                         # Single source of truth for structured copy & campus directories
    │   ├── index.ts                  # Barrel exports
    │   ├── communityContent.ts       # Navigation, hero pillars, marquee topics, principles, themes, tracks, audience
    │   └── universities.ts           # Pakistani universities & entrance student options
    ├── components/                   # Focused, modular UI sections
    │   ├── DevOrbitLogo.tsx          # Animated orbit-and-lightning brand mark + wordmark
    │   ├── OrbitalGraphic.tsx        # Sculptural 3D-depth moving hero emblem + pillar tabs
    │   ├── OrbitalBackground.tsx     # Zero-JS GPU-composited ambient orbital rings
    │   ├── Navbar.tsx                # 3-zone sticky top bar + scroll progress hairline
    │   ├── HeroSection.tsx           # Above-the-fold hero headline, CTA, and orbital monument
    │   ├── TrendingMarquee.tsx       # Hover-pausing editorial strip of trending AI topics
    │   ├── WaitlistSection.tsx       # Accessible waitlist form with PK university quick-select & curiosity starters
    │   ├── WhatIsSection.tsx         # Community definition + student learning psychology principles
    │   ├── ManifestoBand.tsx         # High-contrast editorial brand interlude
    │   ├── ThemesSection.tsx         # Interactive expandable Explore / Connect / Create ledger
    │   ├── TrendingTracksSection.tsx # Upcoming student tracks bento grid
    │   ├── WhoShouldJoinSection.tsx  # Inclusive roster welcoming beginners, entrance students, builders & more
    │   ├── FinalCtaAndFooter.tsx     # Closing call to action & quiet footer (includes Admin link)
    │   ├── AdminDashboard.tsx        # Protected Google-auth waitlist viewer, campus filters & CSV/JSON export
    │   └── ErrorBoundary.tsx         # Graceful runtime error fallback
    ├── services/                     # Firebase SDK & Firestore persistence layer
    │   ├── firebase.ts               # App initialization, connection check, structured error helpers
    │   ├── waitlistService.ts        # Waitlist submission, SHA-256 duplicate protection, error mapping
    │   └── adminWaitlistService.ts   # Admin Google Sign-In, bounded paginated reads & record deletion
    └── utils/                        # Pure decoupled logic + unit tests
        ├── waitlistValidation.ts     # Form validation, email normalization, SHA-256 hashing, rule mirror
        ├── waitlistValidation.test.ts
        ├── waitlistExport.ts         # Filtering, summary metrics, formula-safe CSV & JSON serialization
        ├── waitlistExport.test.ts
        ├── curiosityTopics.ts        # Pure curiosity topic starter toggle helpers
        └── curiosityTopics.test.ts
```

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion**: `motion` (`motion/react`) + GPU-composited CSS/SVG orbital animations
- **Icons**: `lucide-react`
- **Database**: Firebase Firestore (configured via `firebase-applet-config.json`)
- **Testing**: Node built-in test runner (`node:test`) via `tsx`

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or compatible package manager)

### Install & Run Locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Build & Type-Check

```bash
npm run lint   # TypeScript type-check (tsc --noEmit)
npm run build  # Production bundle in dist/
```

### Run Unit & Security Invariant Tests

```bash
npx tsx --test src/utils/waitlistValidation.test.ts src/utils/waitlistExport.test.ts src/utils/curiosityTopics.test.ts firestore.rules.test.ts
```

### Lint Firestore Security Rules

```bash
npx eslint firestore.rules
```

---

## Firestore Waitlist Data Model & Privacy

Submissions are stored in `/waitlist_signups/{emailHash}`, where `{emailHash}` is the 64-character SHA-256 hex digest of the student's normalized (trimmed, lowercase) email address:

| Field | Type | Constraints |
| --- | --- | --- |
| `name` | `string` | 1–100 chars |
| `email` | `string` | 5–254 chars, valid email format |
| `university` | `string` | 2–150 chars |
| `curiosity` | `string` | 0–500 chars (optional) |
| `emailHash` | `string` | 64 lowercase hex chars matching doc ID |
| `createdAt` | `timestamp` | Enforced to equal `request.time` |

Because `firestore.rules` permits public `create` only on valid new `{emailHash}` documents, permanently denies `update`, and restricts `get`, `list`, and `delete` to verified Dev Orbit administrators, duplicate submissions are rejected server-side while keeping student PII inaccessible to visitors.

### Accessing the Admin Console & Exports

1. Open `/#admin` (or click **Admin** in the site footer) and click **Sign in with Google** with the authorized owner account.
2. Search by student name, email, university, or curiosity topic, filter by campus or **Entrance / Pre-University**, copy deduplicated email addresses, or click **Download CSV** / **Download JSON** (CSV output escapes spreadsheet formula characters automatically).
3. **Deploying on Vercel or a custom domain:** Add your live domain (for example, `your-app.vercel.app` or `devorbit.pk`) under **Firebase Console → Authentication → Settings → Authorized domains** so Google Sign-In works on that host.

> **Before public launch:** Review `firestore.rules` in your Firebase Console to confirm it matches your organization's security and moderation policies.

---

## Swapping in an Official Logo File

The brand mark is isolated in `src/components/DevOrbitLogo.tsx`. To drop in an official exported SVG or PNG logo file without affecting layout or spacing, replace the `<svg>` inside `DevOrbitLogo.tsx` (and optionally the central bolt path inside `src/components/OrbitalGraphic.tsx`).
