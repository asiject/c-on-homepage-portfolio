# C-ON Homepage

C-ON 메타버스 소셜 앱의 **공식 홈페이지 + Admin** 프론트엔드 (React · TypeScript · Vite).

## Quick Start

```bash
cd frontend
cp .env.example .env   # VITE_USE_MOCK=true
npm install
npm run dev            # http://localhost:3010
```

- 홈페이지: `/`
- Admin 데모: `/admin` → **데모 로그인**

## Scripts

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (3010) |
| `npm run build` | homepage + admin typecheck + Vite 빌드 |
| `npm run typecheck` | `tsc` (homepage / admin) |
| `npm run test:run` | Vitest 단위 테스트 |
| `npm run test:e2e` | Playwright smoke (`/`, `/admin`) |
| `npm run doctor` | React Doctor 품질 분석 |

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
