# 품질·운영 체크리스트

운영·데모 품질 기록. 포트폴리오 서술과 맞춤: [`PORTFOLIO.md`](./PORTFOLIO.md)

## Lighthouse (실측)

측정: `VITE_USE_MOCK=true` production build + `vite preview` @ `127.0.0.1:4173`, Desktop, **2026-07-14**  
도구: Chrome DevTools MCP `lighthouse_audit` (Performance 제외 — a11y / SEO / Best Practices 중심)

| URL | A11y | Best Practices | SEO | 리포트 |
|-----|------|----------------|-----|--------|
| `/` | **88** | **100** | **92** | [lh-home.html](./assets/lh-home.html) |
| `/admin` (로그인) | **98** | **100** | **91** | [lh-admin.html](./assets/lh-admin.html) |

### `/` Accessibility 갭 (목표 ≥ 90)

- 대비·포커스·헤딩 계층 추가 점검 ([REACT_DOCTOR.md](./REACT_DOCTOR.md) RD-10 등)
- 슬라이더 이미지 `alt` 보완 반영 후 재측정 권장

### 재측정

```bash
cd frontend
export VITE_USE_MOCK=true   # Git Bash
npm run build
npx vite preview --host 127.0.0.1 --port 4173
```

---

## E2E smoke (Playwright)

```bash
cd frontend
npx playwright install chromium   # 최초 1회
npm run test:e2e
```

통과 (2026-07-14): `/` 로드 · `/admin` 데모 로그인 → dashboard

```bash
PLAYWRIGHT_BASE_URL=https://your-preview.vercel.app npm run test:e2e
```

---

## Unit tests (Vitest)

```bash
cd frontend
npm run test:run
```

대상: `xssFilter`, `formHelpers`, `formatMessageId`, `FilterCondition`, `formatDate`, `mockStoreApi` — **15 tests**.

---

## Vercel Preview

1. Root: `frontend` · Env: `VITE_USE_MOCK=true`, `VITE_STORAGE_KEY`
2. Preview URL로 E2E
3. `vercel.json` SPA rewrite 유지

이슈 백로그: [REACT_DOCTOR.md](./REACT_DOCTOR.md)
