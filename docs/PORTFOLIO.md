# C-ON Service Homepage — Portfolio

> 메타버스 소셜 앱 **C-ON** 공식 홈페이지 · 관리자 프론트엔드  
> 기간: **2022.11 ~ 2023.01** · 팀: 프론트엔드 1명(본인) + 서버 개발 1명 + UI 디자이너 1명  
> 포트폴리오 개선: **2026** — TypeScript · Admin 통합 · TanStack Query · 테스트·품질 문서화

---

## Portfolio Card

```
┌─────────────────────────────────────────────────────────┐
│  [스크린샷: Home + Notice + Q&A + Admin]               │
│                                                         │
│  C-ON Service Homepage + Admin                          │
│  React · TypeScript · Vite · TanStack Query · MUI       │
│                                                         │
│  • Homepage + Admin 단일 SPA · 반응형 단일 라우트         │
│  • i18n 한/영 · Mock API 독립 데모                       │
│  • 공지·FAQ·문의 + XSS(SafeHtml) · Admin CRUD           │
│  • Vitest / Playwright · Lighthouse 수치 문서화         │
│                                                         │
│  [Live Demo]  [GitHub]                                  │
└─────────────────────────────────────────────────────────┘
```

---

## One-Liner

> **"기독교 메타버스 앱 C-ON의 공식 홈페이지 프론트엔드를 설계·개발하고, 관리자 콘솔까지 단일 TypeScript SPA로 통합·고도화한 React 프로젝트"**

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **서비스** | C-ON — 캐릭터·광장·공동체·파티플레이 등을 제공하는 기독교 커뮤니티 메타버스 소셜 앱 |
| **홈페이지 역할** | 앱 런칭 마케팅, 스토어 다운로드, 공지사항, FAQ·문의 고객지원 |
| **Admin 역할** | 계정·메뉴·권한·블랙리스트, 공지·FAQ·문의 콘텐츠 CRUD |
| **기간** | 2022.11 ~ 2023.01 (런칭) · 2026 포트폴리오 리팩터 |
| **팀 구성** | 프론트엔드 개발 1명(본인), 서버 개발 1명, UI 디자이너 1명 |
| **본인 포지션** | 프론트엔드 개발 전담 · 이후 Admin 통합·품질 개선 |
| **데모** | Mock API + Admin 데모 로그인 (`VITE_USE_MOCK=true`) |

---

## 담당 기능

### 본인 담당 — 프론트엔드

#### 1. Home — 서비스 랜딩
- 히어로 + 앱 다운로드 CTA
- 캐릭터·광장·공동체·파티플레이·사랑방·영화관 소개
- `react-slick` 슬라이더, lazy `ReactPlayer`
- 데스크톱/모바일 반응형 (`useIsMobile`)

#### 2. Download / Notice / Q&A
- 스토어 QR, 공지 목록·검색·상세, FAQ·문의 폼·파일 업로드
- `SafeHtml` + DOMPurify XSS 방어
- Mock / 실서버 API 전환

#### 3. Admin (`/admin`)
- 데모 로그인 · 대시보드
- 계정·메뉴·권한·블랙리스트
- 공지·FAQ·문의 CRUD + CKEditor (lazy)
- **반응형 단일 라우트** (데스크톱/모바일 컴포넌트 통합)
- 서버 상태: **TanStack Query v5** / UI·세션: Recoil

#### 4. 공통
- i18n (`react-intl` ko/en)
- 공유 HTTP 클라이언트 (`api/http.ts`)
- Vite chunk 분리 (admin / ckeditor / mui / vendor …)
- Vitest 단위 테스트 · Playwright smoke E2E

### 팀 협업 영역

| 역할 | 담당 내용 |
|------|-----------|
| **서버 개발자** | REST API, AWS Lightsail 배포 |
| **UI 디자이너** | 시안·카피·데스크톱/모바일 가이드 |

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React 18, TypeScript, Vite 6 |
| UI | MUI 5, Emotion |
| State | Recoil (UI/locale/auth) · **TanStack Query** (Admin 서버 상태) |
| Routing | React Router v6 + lazy (`AdminRoot`, 페이지, CKEditor) |
| Form | react-hook-form |
| i18n | react-intl |
| Security | DOMPurify (`SafeHtml`), secure-web-storage |
| API | axios 공유 인스턴스 + Mock adapter |
| Test | Vitest · Playwright |
| Deploy | Vercel (SPA + Mock) / 당시 운영: Lightsail (서버 담당) |

---

## 강조할 기술 포인트

### 1. 반응형 단일 라우트

`/m/` 이원 구조 대신 MUI breakpoint + `useIsMobile`로 Homepage·Admin 모두 단일 라우트에서 반응형 UI를 제공합니다.

### 2. API · Mock 레이어

```typescript
// api/client.ts — homepage
const isMockMode = import.meta.env.VITE_USE_MOCK === "true"
export const fetchNotices = async (): Promise<NoticeItem[]> => {
  if (isMockMode) return mockApi.getNotices()
  const { data } = await apiClient.get("/api/v1/admin/notice/")
  return data
}
```

Admin은 `adminApi` + `useAdminQueries` (TanStack Query)로 목록·상세·캐시 무효화를 통일했습니다.

### 3. 보안 — XSS

Homepage·Admin HTML은 `SafeHtml`로 DOMPurify 정화 후 렌더링합니다. (일반 / 리치 에디터 허용 태그 분리)

### 4. 성능

| 항목 | 구현 |
|------|------|
| 라우트 lazy | Homepage 페이지 + **AdminRoot** |
| CKEditor lazy | Admin 작성 화면에서만 로드 |
| ReactPlayer / slick | Home에서만 |
| Vite manualChunks | admin, ckeditor, mui, vendor, forms … |

### 5. 품질 · 운영 (2026)

| 항목 | 수치 / 도구 |
|------|-------------|
| Unit | Vitest — xss / util / mockStore (**15 tests**) |
| E2E | Playwright — `/`, `/admin` 데모 로그인 |
| Lighthouse (Desktop, MCP, 2026-07-14) | `/` A11y **88** · BP **100** · SEO **92** |
| | `/admin` A11y **98** · BP **100** · SEO **91** |
| CI 가드 | `build`에 homepage + admin `tsc` 포함 |

상세: [`QUALITY.md`](./QUALITY.md), [`REACT_DOCTOR.md`](./REACT_DOCTOR.md)

---

## 기술적 도전과 해결

### 런칭 당시 (2022~2023)
- 프론트 단독 + 서버 API 연동, Vite proxy 로컬 개발
- 디자이너 시안을 반응형 단일 컴포넌트로 통합
- 런칭 전 Lighthouse·실기기 QA (수치 미기록)

### 포트폴리오 고도화 (2026)
- Admin JSX → TSX, Homepage와 **단일 저장소 SPA** 통합
- Admin Desktop/Mobile 중복 제거 · Recoil API → TanStack Query
- XSS 경로 통일 · 레거시 의존성 제거
- 테스트·Lighthouse 수치를 문서에 **정량 기록** (회고의 아쉬움 보완)

---

## 잘한 점 · 회고

### 잘한 점
- 디자이너·서버와 협업해 런칭용 고객지원 플로우(공지·FAQ·문의) UI 완성
- 반응형 단일 라우트로 유지보수 비용 감소
- 포트폴리오에서 Mock 데모 + Admin까지 **재현 가능한 형태로** 정리

### 아쉬운 점 · 배운 점
- 런칭 당시 Lighthouse 수치를 남기지 못함 → 2026에 측정·문서화로 보완
- 서버 상태와 UI 전역 상태를 분리(TanStack Query / Recoil)해야 캐시·로딩이 단순해짐
- 테스트(unit → e2e smoke)를 초기에 깔아 두면 Mock 데모 회귀를 싸게 막을 수 있음

---

## 정량적 결과

| 지표 | 값 | 비고 |
|------|-----|------|
| Lighthouse `/` | A11y 88 / BP 100 / SEO 92 | Desktop preview, 2026-07-14 |
| Lighthouse `/admin` | A11y 98 / BP 100 / SEO 91 | 로그인 화면 |
| Vitest | 15 passed | `npm run test:run` |
| Playwright smoke | 2 passed | homepage + admin demo login |
| Typecheck | homepage + admin | build pipeline |

리포트 HTML: [`docs/assets/lh-home.html`](./assets/lh-home.html), [`docs/assets/lh-admin.html`](./assets/lh-admin.html)

---

## Mock API 데모 실행

```bash
cd frontend
cp .env.example .env
# VITE_USE_MOCK=true
npm install
npm run dev
# Admin: http://localhost:3010/admin → 데모 로그인
```

| 환경 변수 | 설명 |
|-----------|------|
| `VITE_USE_MOCK` | `true` — Mock (기본) |
| `VITE_STORAGE_KEY` | sessionStorage 난독화 키 |
| `VITE_API_BASE_URL` | Mock off 시 실서버 |

---

## Repository · 배포

| 항목 | 상태 |
|------|------|
| GitHub | [`asiject/c-on-homepage-portfolio`](https://github.com/asiject/c-on-homepage-portfolio) · 브랜치 `c-on-homepage-portfolio` |
| Live Demo | https://c-on-homepage-portfolio.vercel.app (`VITE_USE_MOCK=true`, OAuth 미사용, 영상 mp4 제외) |
| 정적 에셋 | `frontend/public/img/` — [`ASSETS.md`](../frontend/public/ASSETS.md) |
| 품질 문서 | [`QUALITY.md`](./QUALITY.md) |

---

## 역할별 포트폴리오 키워드

| 지원 직무 | 강조 포인트 |
|----------|------------|
| **프론트엔드** | React, TypeScript, TanStack Query, Recoil, 반응형 SPA, Admin 통합 |
| **웹 퍼블리셔** | MUI responsive, slick/ReactPlayer, i18n |
| **협업** | REST API 연동, 3인 팀, 파일 업로드 UI |
| **품질** | Vitest, Playwright, Lighthouse 문서화, XSS |

---

## 스크린샷 권장 구성

1. Home (Desktop / Mobile)
2. Notice · Q&A
3. Admin 데모 로그인 · Dashboard
4. Admin 공지/FAQ 작성 (CKEditor)
5. Download QR

---

## 면접 예상 질문 · 답변 포인트

**Q. 팀에서 어떤 역할을 맡았나?**  
→ 프론트엔드 담당. Home·Download·Notice·Q&A UI·API 연동·i18n·반응형. 이후 Admin을 동일 SPA에 통합하고 TypeScript·Query·테스트로 고도화.

**Q. Admin은 어떻게 붙였나?**  
→ `/admin` lazy 로드, Mock으로 데모 로그인. 서버 상태는 TanStack Query, 레이아웃·세션은 Recoil. Desktop/Mobile 중복 페이지를 반응형으로 합침.

**Q. 상태는 왜 둘로 나눴나?**  
→ 서버 캐시·무효화는 Query가 맞고, locale/메뉴 타이틀/로그인 유저 같은 UI 전역은 Recoil로 유지하는 편이 단순하다.

**Q. XSS는?**  
→ 공지·FAQ·문의 HTML을 `SafeHtml` + DOMPurify로 렌더. Admin 리치 에디터는 허용 태그를 분리.

**Q. 성능·품질은?**  
→ 라우트/Admin/CKEditor lazy, chunk 분리. Vitest·Playwright smoke, Lighthouse 수치를 docs에 기록.

---

*Last updated: 2026-07-14 · C-ON Homepage + Admin Portfolio*
