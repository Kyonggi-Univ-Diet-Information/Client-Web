# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**기룡아 밥먹자!** — A campus dining information service for Kyonggi University. This is a **pnpm monorepo** managed by Turborepo, containing multiple apps and shared config packages.

## Commands

All commands should be run from the repo root unless otherwise noted.

### Development
```bash
pnpm dev           # Start all apps in dev mode (turbo)
pnpm build         # Build all apps
pnpm lint          # Lint all packages
pnpm format        # Prettier format (ts, tsx, md files)
```

### Web App (apps/web)
```bash
cd apps/web
pnpm dev           # next dev
pnpm build         # next build
pnpm lint          # eslint
pnpm lint:fix      # eslint --fix
pnpm test          # jest
pnpm test:watch    # jest --watch
pnpm test:coverage # jest --coverage
pnpm analyze       # Bundle analysis (ANALYZE=true next build)
```

### Running a Single Test
```bash
cd apps/web
pnpm test -- --testPathPattern="ReviewItem"
```

## Monorepo Structure

```
apps/
  web/          # Main Next.js 15 app (App Router) — primary focus
  land/         # SolidJS landing page
packages/
  config/       # @kiryong/config — shared ESLint and TypeScript configs
  design-system/ # @kiryong/design-system — UI component library + Storybook
```

## Web App Architecture (Feature Sliced Design)

The web app (`apps/web/src/`) strictly follows **FSD (Feature Sliced Design)**. Layers are imported top-down only — never the reverse.

| Layer | Path | Purpose |
|---|---|---|
| `app/` | Next.js App Router | Routes, layouts, global styles, API routes |
| `page/` | `src/page/` | Page-level components (FSD "pages" layer, renamed to avoid Next.js conflict) |
| `widgets/` | `src/widgets/` | Composite components assembling features/entities |
| `features/` | `src/features/` | Feature slices — each has `api/`, `model/`, `ui/` |
| `entities/` | `src/entities/` | Domain entity models and UI |
| `shared/` | `src/shared/` | Shared infra — HTTP client, query keys, UI primitives, utils |

Layer rule: `app → page → widgets → features → entities → shared`

Cross-slice rules (enforced by ESLint):
- `features/{slice}` can only be imported from `page/`, `widgets/`, or the same slice
- `widgets/{slice}` cannot import another `widgets/{slice}`
- `entities/{slice}` cannot import another `entities/{slice}`

### Directory Structure

```
src/
├── app/
│   ├── (withHeader)/          # Routes with header + bottom nav
│   │   ├── @modal/            # Parallel route — modal overlays (campus, review, search)
│   │   ├── campus/
│   │   ├── review/
│   │   ├── search/
│   │   └── user/
│   ├── (withoutHeader)/       # Full-screen routes
│   │   ├── auth/
│   │   ├── entry/
│   │   ├── maintenance/
│   │   └── review/
│   ├── _styles/               # Global CSS
│   ├── api/                   # BFF proxy, auth callbacks, purge-dorm
│   └── layout.tsx
├── page/
│   ├── campus/
│   ├── dorm/
│   ├── entry/
│   ├── home/
│   ├── review/
│   ├── search/
│   └── user/
├── widgets/
│   ├── layout/                # Header, BottomNavBar
│   ├── providers/             # ErrorProvider, SwrProvider
│   ├── campus/
│   ├── dorm/
│   ├── review/
│   └── search/
├── features/
│   ├── auth/                  # OAuth login, useIsAuthenticated
│   ├── campus/
│   ├── dorm/
│   ├── review/
│   ├── search/
│   └── user/
├── entities/
│   ├── campus/
│   ├── dorm/
│   ├── review/
│   └── search/
└── shared/
    ├── api/                   # Http client, endpoints, query keys, base types
    ├── constants/
    ├── lib/
    ├── types/
    ├── ui/                    # UI primitives (shadcn-style)
    └── utils/
```

### Routing

- **`(withHeader)`** layout group — pages rendered with top header + bottom nav
- **`(withoutHeader)`** layout group — full-screen pages
- **`@modal`** parallel route — modal overlays within the `(withHeader)` group
- Dynamic segments: `[foodCourtId]`, `[restaurantId]`, `[categoryKey]`, `[day]`
- Campus food court pages use `generateStaticParams()` for pre-rendering

### Data Fetching

- **Server components**: `fetch()` with Next.js cache tags (`next.tags` + `revalidate`) for ISR
- **Client components**: SWR for client-side data fetching
- **HTTP client**: Custom `Http` class in `src/shared/api/api-handlers.ts`
  - `Http.get/post/del` — goes through BFF route (`/api/bff/*`)
  - `Http.getDirect/postDirect` — calls external API directly (build-time / auth only)
  - 401 responses trigger auto-redirect to login
- **Query keys**: factory in `src/shared/api/api-keys.ts` — shared between SWR and Next.js cache tags
- **Server actions**: in each `features/{slice}/api/` — use `runServerAction()` from `src/shared`

### State Management

- **Server state**: SWR (client) / Next.js fetch cache (server)
- **Client state**: Zustand

### Authentication

- OAuth providers: Kakao, Google, Apple
- Flow: social login code → `/api/bff/auth/*` → token cookies set
- Cookie handling is automatic in SSR context
- Key hooks in `src/features/auth/model/`

## ESLint Import Order (enforced)

Imports must be ordered in groups with blank lines between each group:

1. Node.js built-ins
2. External packages
3. Internal path aliases in this order:
   - `@/app/**`
   - `@/page/**`
   - `@/widgets/**`
   - `@/features/**`
   - `@/entities/**`
   - `@/shared/**`
4. Relative imports

Alphabetical ordering is required within each group. Run `pnpm lint:fix` to auto-fix.

## Key Conventions

- **Path alias**: `@/*` maps to `apps/web/src/*`
- **Styling**: vanilla-extract — 컴포넌트 옆에 `Component.css.ts`를 두고 `import * as styles from './Component.css'`로 써요. 조건부 클래스는 `cn()`(clsx) 또는 `styleVariants`
  - 토큰·공용 스타일은 `@/shared/styles` (`vars`, `media`, `gutterX`, `withSafeTop()` 등). `*.css.ts`는 함수를 export할 수 없어서 헬퍼는 `shared/styles/tokens.ts`에 둬요
  - `className`으로 덮어쓸 수 있어야 하는 기본 스타일은 `componentsLayer`에 넣어요 (레이어 순서: reset < components < 레이어 밖)
  - 자식 요소 선택자(`& > svg` 등)는 `selectors`에 못 써요 — `globalStyle`을 써요
- **Component marking**: Client components require `'use client'`; server components are async
- **Animations**: Use `motion` (Framer Motion equivalent)
- **Accessible primitives**: Radix UI for interactive components

## Tech Stack

- **Next.js 15** (App Router), **React 19**
- **vanilla-extract**, **Radix UI**, **Motion**
- **SWR**, **Zustand**, **react-hook-form**
- **Jest + React Testing Library** for tests
- **Turborepo + pnpm** for monorepo
