# Static Assets

이미지·영상은 **원래 서비스에서 쓰이던 파일**을 `zion-rachel/server/public`에서 그대로 복사해 사용합니다.  
(신규 생성·대체 이미지 없음)

Vite 빌드 시 `public/` → 루트 경로(`/img/...`, `/video/...`)로 제공됩니다.

## 출처

| 대상 | 원본 경로 |
|------|-----------|
| 이미지 | `zion-rachel/server/public/img/` |
| 영상 | `zion-rachel/server/public/video/` |
| CCC 로고 | `zion-rachel/server/public/svg/main/Logo-CCC.svg` → `img/ccc_logo.svg` (원본에 `ccc_logo.webp` 없음) |
| favicon | `zion-rachel/server/public/favicon.ico` |

## 배치된 에셋

### 이미지 (`public/img/`)
- logo.webp, home-logo.webp, menu.webp, tothetop.webp
- top_background.webp, top_background_m.webp
- character.webp, circle1~6.webp
- community1~3.webp, sarangbang1~4.webp
- ccc_logo.svg, jesus-film.webp, atomy.webp, vlm_logo.webp
- app_store.webp, play_store.webp, qr_app_store.webp, qr_play_store.webp

### 영상 (`public/video/`) — **포트폴리오 repo 제외**
- 로컬 전용: `square.mp4`, `partyplay.mp4`, `cinema.mp4` (gitignore)
- Live Demo(Vercel)에서는 홈 영상 플레이어가 비어 있을 수 있음
- 원본: `zion-rachel/server/public/video/`에서 로컬로만 복사

재복사 (이미지):

```bash
cp ../zion-rachel/server/public/img/*.webp frontend/public/img/
# 영상은 선택 (repo에는 커밋되지 않음)
# cp ../zion-rachel/server/public/video/{square,partyplay,cinema}.mp4 frontend/public/video/
```
