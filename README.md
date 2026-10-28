# C-ON Homepage

> 상태: **Portfolio demo** (Mock API) · Production 백엔드 미연동

## 이력서 문장

- 기독교 메타버스 앱 C-ON의 공식 홈페이지와 관리자 콘솔을 React·TypeScript SPA로 구현하고, 공지·FAQ·문의 CRUD를 Mock과 실서버로 전환 가능한 API 계층에 연결했습니다.
- TanStack Query·Recoil로 상태를 분리하고 XSS 방어, Vitest·Playwright, Lighthouse(홈 A11y 88 / Admin A11y 98)를 갖춘 공개 데모입니다.

Live: https://c-on-homepage-portfolio.vercel.app

C-ON 메타버스 소셜 앱의 **공식 홈페이지 + Admin** 프론트엔드 (React · TypeScript · Vite).

## Requirements

- Node.js **20+** (권장 LTS), npm 10+
- OS: Windows / macOS / Linux (Git Bash 또는 동등한 셸)

## Quick Start

```bash
git clone https://github.com/asiject/c-on-homepage-portfolio.git
cd c-on-homepage-portfolio/frontend
cp .env.example .env   # VITE_USE_MOCK=true, VITE_STORAGE_KEY 확인
npm install
npm run dev            # → http://localhost:3010
```

- 홈페이지: `/`
- Admin 데모: `/admin` → **데모 로그인**

로컬 env는 `.env.example` 복사로 충분. 배포 시 `VITE_STORAGE_KEY`는 Vercel 대시보드 env에만 설정 (커밋 금지).

## Scripts

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (3010) |
| `npm run build` | homepage + admin typecheck + Vite 빌드 |
| `npm run typecheck` | `tsc` (homepage / admin) |
| `npm run test:run` | Vitest 단위 테스트 |
| `npm run test:e2e` | Playwright smoke (`/`, `/admin`) |
| `npm run doctor` | React Doctor 품질 분석 |

## Troubleshooting

| 증상 | 확인 |
|------|------|
| 포트 사용 중 | `frontend/vite.config.ts`의 3010, 또는 해당 프로세스 종료 |
| API / 로그인 실패 | `.env`에 `VITE_USE_MOCK=true`, `VITE_STORAGE_KEY` 존재 여부 |
| `VITE_STORAGE_KEY` 관련 오류 | `.env.example`을 다시 복사했는지 확인 |

## Vercel Deploy (포트폴리오 데모)

- **Live:** https://c-on-homepage-portfolio.vercel.app
- GitHub: [`asiject/c-on-homepage-portfolio`](https://github.com/asiject/c-on-homepage-portfolio)
- Branch: `c-on-homepage-portfolio`
- Root: monorepo `vercel.json` → `frontend` 빌드
- Env: `VITE_USE_MOCK=true`, `VITE_STORAGE_KEY` (Vercel only)
- OAuth: 미사용 (Admin **데모 로그인**)
- 영상 mp4: repo/배포 제외

자세한 내용: [`frontend/README.md`](./frontend/README.md)

## Docs

| 문서 | 내용 |
|------|------|
| [`frontend/README.md`](./frontend/README.md) | 기술 스택·아키텍처·Mock API·배포 |
| [`docs/PORTFOLIO.md`](./docs/PORTFOLIO.md) | 포트폴리오용 프로젝트 소개·회고 |
| [`docs/QUALITY.md`](./docs/QUALITY.md) | Lighthouse·테스트·Preview 체크리스트 |
| [`docs/REACT_DOCTOR.md`](./docs/REACT_DOCTOR.md) | 코드 품질 이슈 백로그 |
