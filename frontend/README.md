# C-ON Service Homepage + Admin

> 상태: **Portfolio demo** (Mock API) · Production 백엔드 미연동  
> 기독교 메타버스 소셜 앱 **C-ON**의 공식 홈페이지 · 관리자 콘솔  
> React 18 · TypeScript · Vite · TanStack Query · Recoil · MUI

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF)](https://vitejs.dev/)

---

## 프로젝트 소개

C-ON은 캐릭터·광장·공동체·파티플레이·사랑방·영화관 등을 제공하는 **메타버스형 소셜 앱**입니다.  
본 저장소는 앱 런칭용 **서비스 홈페이지**와 **Admin 콘솔**을 하나의 TypeScript SPA로 제공합니다. Mock API로 백엔드 없이 데모·포트폴리오 시연이 가능합니다.

### 주요 기능

| 영역 | 경로 | 설명 |
|------|------|------|
| **Home** | `/` | 히어로, 캐릭터/광장/커뮤니티, 영상·슬라이더, 후원사 |
| **Download** | `/download` | App Store / Play Store QR |
| **Notice** | `/notice` | 공지 목록·검색·상세·페이지네이션 |
| **Q&A** | `/ask` | FAQ + 문의 폼 + 이미지 업로드 |
| **Admin** | `/admin` | 대시보드, 계정·메뉴·권한·블랙리스트, 공지·FAQ·문의 CRUD (데모 로그인) |

### 기술 스택

| 영역 | 기술 |
|------|------|
| Core | React 18, TypeScript, Vite 6 |
| UI | MUI 5, Emotion (`sx` 반응형) |
| Homepage state | Recoil (locale 등 UI) + axios / Mock |
| Admin 서버 상태 | **TanStack Query v5** |
| Admin UI/auth | Recoil (layout, session) |
| i18n | react-intl (ko / en) |
| Security | DOMPurify (`SafeHtml`), SecureStorage |
| Editor | CKEditor 5 (Admin, lazy chunk) |
| Test | Vitest, Playwright |
| Deploy | Vercel (`vercel.json` SPA rewrite) |

---

## 아키텍처

```
frontend/
├── public/                 # img/, video/, ASSETS.md
├── e2e/                    # Playwright smoke
├── src/
│   ├── admin/              # Admin (/admin) — TSX, TanStack Query, Mock
│   │   ├── api/            # adminApi + query keys
│   │   ├── hooks/          # useAdminQueries
│   │   ├── mocks/          # mockStore / handlers
│   │   └── components/     # pages, layout, tables, editor
│   ├── api/                # 공유 http + homepage client + mock
│   ├── components/         # homepage layout / pages / SafeHtml
│   ├── hooks/              # useResponsive, useScrollToTop
│   ├── locale/             # ko, en
│   ├── recoils/            # homepage Recoil
│   ├── theme/ · types/ · utils/
│   ├── App.tsx             # 라우트 + AdminRoot lazy
│   └── main.tsx
├── vitest.config.ts
├── playwright.config.ts
├── vercel.json
└── .env.example
```

### 코드 진입점

| 영역 | 파일 |
|------|------|
| Homepage 라우트 | `src/App.tsx` |
| Admin 루트 | `src/admin/AdminRoot.tsx` |
| Homepage Mock | `src/api/mock/data.ts` |
| Admin Mock | `src/admin/mocks/` (`mockStore`, `mockHandlers`) |

### 설계 하이라이트 (v2)

| Before | After |
|--------|-------|
| JSX 혼재 · Admin 분리 | Homepage + Admin **단일 TS SPA** |
| `/` + `/m/` 이원 라우트 | **단일 반응형 라우트** (`useIsMobile`) |
| Admin Recoil selector API | Admin **TanStack Query** + 공유 `http` |
| `dangerouslySetInnerHTML` | **SafeHtml** / DOMPurify |
| 레거시 `react-google-login` / `history` | OAuth 리다이렉트 · 제거 |
| 테스트 없음 | Vitest unit + Playwright smoke |
| build에 homepage tsc만 | **homepage + admin** typecheck → build |

---

## Requirements

- Node.js **20+** (권장 LTS), npm 10+
- OS: Windows / macOS / Linux (Git Bash 또는 동등한 셸)

## 시작하기

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

- Homepage: [http://localhost:3010](http://localhost:3010)
- Admin: [http://localhost:3010/admin](http://localhost:3010/admin) → **데모 로그인**

로컬은 `.env.example` 값으로 충분. 배포용 `VITE_STORAGE_KEY`는 Vercel 대시보드 env에만 설정 (커밋 금지).

### 환경 변수

| 변수 | 설명 | 기본 |
|------|------|------|
| `VITE_STORAGE_KEY` | sessionStorage 난독화 키 (민감 토큰 저장 금지) | (필수) |
| `VITE_USE_MOCK` | Mock API | `true` |
| `VITE_API_BASE_URL` | Mock off 시 API base | `` |
| `VITE_GOOGLE_LOGIN_URL` | 실서버 Google OAuth 리다이렉트 (선택) | `/login/google` |

스키마: [`.env.example`](./.env.example)

### 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (3010) |
| `npm run build` | typecheck(home+admin) + Vite 빌드 |
| `npm run preview` | 빌드 미리보기 |
| `npm run typecheck` | `tsc` × 2 |
| `npm run test` / `test:run` | Vitest |
| `npm run test:e2e` | Playwright (`/`, `/admin` 데모 로그인) |
| `npm run doctor` | React Doctor |

E2E 최초: `npx playwright install chromium`  
Preview URL: `PLAYWRIGHT_BASE_URL=https://... npm run test:e2e`

### Troubleshooting

| 증상 | 확인 |
|------|------|
| 포트 사용 중 | `vite.config.ts`의 3010, 또는 해당 프로세스 종료 |
| API / 로그인 실패 | `.env`에 `VITE_USE_MOCK=true`, `VITE_STORAGE_KEY` 존재 여부 |
| `VITE_STORAGE_KEY` 관련 오류 | `.env.example`을 다시 복사했는지 확인 |

---

## Mock API

`VITE_USE_MOCK=true`일 때 Homepage·Admin 공통으로 Mock이 동작합니다.

| Endpoint | 동작 |
|----------|------|
| `GET /api/v1/admin/notice/` 등 | 공지·FAQ·문의 CRUD |
| `GET /api/v1/admin/users` 등 | 계정·메뉴·권한·블랙리스트 |
| `POST /api/v1/login` | Admin 데모 로그인 |
| `POST /api/v1/admin/file` | Blob URL 업로드 |

- Homepage mock: `src/api/mock/data.ts`
- Admin mock: `src/admin/mocks/` (`mockStore`, `mockHandlers`)

---

## Vercel 배포 (포트폴리오)

| 항목 | 값 |
|------|-----|
| Repo | [asiject/c-on-homepage-portfolio](https://github.com/asiject/c-on-homepage-portfolio) |
| Branch | `c-on-homepage-portfolio` |
| Live | https://c-on-homepage-portfolio.vercel.app |
| Root | monorepo `vercel.json` → frontend 빌드 |
| Build / Output | `npm run build` → `dist` |
| `VITE_USE_MOCK` | `true` |
| `VITE_STORAGE_KEY` | Vercel env에만 설정 (커밋 금지) |
| OAuth | 미사용 — Admin **데모 로그인** |
| 영상 | `public/video/*.mp4` git 제외 |

`vercel.json` — SPA fallback + assets 캐시

정적 에셋: [`public/ASSETS.md`](./public/ASSETS.md)

---

## 관련 문서

- [`../docs/PORTFOLIO.md`](../docs/PORTFOLIO.md) — 포트폴리오
- [`../docs/QUALITY.md`](../docs/QUALITY.md) — Lighthouse·테스트
- [`../docs/REACT_DOCTOR.md`](../docs/REACT_DOCTOR.md) — 품질 백로그

---

© 2022 CCC VLM. All rights reserved.  
포트폴리오·데모 전용 — 별도 `LICENSE` 없음 (무단 재배포 금지).
