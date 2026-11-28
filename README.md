# WideAngle Website 2.0

Frontend architecture foundation for the WideAngle 2.0 website, built with Next.js App Router, TypeScript (strict mode), Tailwind CSS v4, and shadcn/ui.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Component Foundation**: shadcn/ui (`components.json`)
- **Icons**: Lucide React
- **Package Manager**: `npm` (`package-lock.json`)

## Prerequisites

- **Node.js**: `>= 20.x` (verified with `v24.4.1`)
- **npm**: `>= 10.x` (verified with `11.6.0`)

## Installation

```bash
npm install
```

Copy `.env.example` to `.env.local` if you need to override local environment variables:

```bash
cp .env.example .env.local
```

## Development Commands

```bash
npm run dev        # Start Next.js development server
npm run typecheck  # Run TypeScript compiler check (tsc --noEmit)
npm run lint       # Run ESLint
```

## Build & Production

```bash
npm run build      # Create production build
npm run start      # Serve production build
```

## Folder Structure Overview

- `public/` — Static media (`images/`, `icons/`, `fonts/`, `videos/`, `models/`)
- `src/app/` — App Router routes (`about/`, `services/`, `work/`, `shop/`, `contact/`), root layout, and global styles
- `src/components/` — UI primitives (`ui/`), layout (`layout/`), sections (`sections/`), shared (`shared/`), and isolated 3D scenes (`3d/`)
- `src/features/` — Domain feature modules (`about/`, `services/`, `portfolio/`, `contact/`)
- `src/hooks/` — Shared custom React hooks
- `src/lib/` — Utilities, constants, and typed site config
- `src/types/` — Shared TypeScript types
- `src/data/` — Static structured content
- `src/store/` — Global Zustand stores (when required)
- `src/styles/` — Centralized CSS design tokens (`tokens.css`)
- `docs/` — Project documentation ([PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md), [ARCHITECTURE.md](./docs/ARCHITECTURE.md), [DEVELOPMENT_GUIDELINES.md](./docs/DEVELOPMENT_GUIDELINES.md), [DEPENDENCIES.md](./docs/DEPENDENCIES.md))
