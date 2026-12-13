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
| `features/` | `src/features/` | 사용자 행동(동사) — 상태를 바꾸는 mutation, 폼/플로우 전용 조회, 그 행동의 UI·상태 |
| `entities/` | `src/entities/` | 도메인 데이터(명사) — 타입, 조회(`fetch*`, SWR fetcher, `generateStaticParams`), 도메인 규칙·표시 UI |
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
│   ├── _providers/            # SwrProvider
│   ├── _styles/               # Global CSS
│   ├── api/                   # BFF proxy, auth callbacks, purge-dorm
│   └── layout.tsx
├── page/
│   ├── campus/
│   ├── dorm/
│   ├── entry/
│   ├── error/                 # error.tsx, global-error.tsx 공용 화면
│   ├── home/
│   ├── review/
│   ├── search/
│   └── user/
├── widgets/
│   ├── layout/                # Header, BottomNavBar
│   ├── campus/
│   ├── dorm/
│   ├── review/
│   └── search/
├── features/
│   ├── auth/                  # OAuth login, useIsAuthenticated
│   ├── campus/                # 메뉴 좋아요 토글
│   ├── review/                # 리뷰 작성·삭제·좋아요·신고·차단
│   ├── search/                # 헤더 검색 오버레이, 최근 검색어
│   └── user/                  # 회원 탈퇴
├── entities/
│   ├── campus/
│   ├── dorm/
│   ├── review/
│   ├── search/
│   └── user/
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
- **HTTP client**: Custom `Http` class in `src/shared/api/apiHandlers.ts`
  - `Http.get/post/del` — goes through BFF route (`/api/bff/*`)
  - `Http.getDirect/postDirect` — calls external API directly (build-time / auth only)
  - 401 responses trigger auto-redirect to login
- **Query keys**: factory in `src/shared/lib/queryKey.ts` — shared between SWR and Next.js cache tags (`src/shared/api/apiKeys.ts`는 쿠키 키)
- **Server actions**: mutation은 `features/{slice}/api/`, 조회용 서버 액션(`getReviewsAction` 등)은 `entities/{slice}/api/` — mutation은 `runServerAction()` from `src/shared` 사용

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
- **Barrel export**: `index.ts` barrel은 `page/{slice}`와 `shared/{segment}`(`api`, `constants`, `lib`, `styles`, `types`, `ui`, `utils`)에만 둬요
  - `shared` 밖에서는 항상 barrel로 import해요 (`@/shared/api`, `@/shared/lib` …). `@/shared/lib/queryKey` 같은 deep import는 쓰지 않아요 (`jest.mock` 대상 경로는 예외)
  - `shared` 안의 파일끼리는 파일 경로로 import해요 — barrel끼리 서로 import하면 `api` ↔ `lib` 순환 참조가 생겨요
  - barrel에 들어가는 모듈은 최상단에서 서버 전용 모듈(`next/headers` 등)을 import하면 안 돼요. 필요하면 함수 안에서 `await import('next/headers')`로 불러요
  - `widgets`·`features`·`entities`는 barrel 없이 파일 경로로 import해요 (`@/widgets/campus/CampusMenuCard`, `@/entities/review/api/fetchReviewPaged`)
- **Styling**: vanilla-extract — `ui/` 및 `widgets/{slice}/` 아래 컴포넌트는 `Component/index.tsx` + `Component/index.css.ts`(+ `index.test.tsx`) 폴더 구조로 두고 `import * as styles from './index.css'`로 써요 (스타일이 없어도 폴더/`index.tsx`). 조건부 클래스는 `cn()`(clsx) 또는 `styleVariants`
  - 토큰·공용 스타일은 `@/shared/styles` (`vars`, `media`, `gutterX`, `withSafeTop()` 등). `*.css.ts`는 함수를 export할 수 없어서 헬퍼는 `shared/styles/tokens.ts`에 둬요
  - `className`으로 덮어쓸 수 있어야 하는 기본 스타일은 `componentsLayer`에 넣어요 (레이어 순서: reset < components < 레이어 밖)
  - 자식 요소 선택자(`& > svg` 등)는 `selectors`에 못 써요 — `globalStyle`을 써요
- **Component marking**: Client components require `'use client'`; server components are async
- **Animations**: Use `motion` (Framer Motion equivalent)
- **Accessible primitives**: Radix UI for interactive components

## Testing Conventions

**위치·이름**
- 테스트는 대상 파일 바로 옆에 같은 이름으로 둬요: `foo.ts` → `foo.test.ts`, `Component/index.tsx` → `Component/index.test.tsx`
- `__tests__` 폴더나 `src/` 루트의 모아둔 테스트는 쓰지 않아요 (jest `testMatch`도 `*.test.*`만 잡아요)
- 여러 모듈을 함께 렌더·mock하는 테스트는 `.integration.test.tsx`로 구분해요
- JSX가 있을 때만 `.tsx`
- 테스트 파일은 같은 폴더의 대상만 테스트해요. 다른 패키지(`@kiryong/design-system`)나 다른 슬라이스를 검증하는 테스트는 두지 않아요
- 컴포넌트 파일 안의 순수 함수를 테스트하고 싶다면 `model/`로 빼고 그 옆에 테스트를 둬요

**무엇을 테스트하나**
| 대상 | 기준 |
|---|---|
| `features/*/api`의 mutation (submit·remove·toggle·login) | 필수 |
| `model/`·`shared/lib`·`shared/utils`의 함수·훅 (분기·변환·부수효과가 있는 것) | 필수 |
| 상호작용이 복잡한 컴포넌트 (폼, 목록+액션) | 권장 |
| 단순 조회 wrapper (`fetch*`), 표시만 하는 컴포넌트, 상수·타입만 있는 파일 | 선택 |

**작성 팁**
- `Http`는 `jest.mock('@/shared/api/apiHandlers')`로 mock하고 코드·테스트 모두 `@/shared/api` barrel에서 import해요
- jsdom은 `window.location` 교체·페이지 이동을 지원하지 않아요. 이동 URL은 순수 함수로 분리해서 검증해요 (`useSocialLogin`의 `getKakaoAuthorizeUrl` 참고)

## Tech Stack

- **Next.js 15** (App Router), **React 19**
- **vanilla-extract**, **Radix UI**, **Motion**
- **SWR**, **Zustand**, **react-hook-form**
- **Jest + React Testing Library** for tests
- **Turborepo + pnpm** for monorepo
