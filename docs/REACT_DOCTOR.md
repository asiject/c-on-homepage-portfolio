# React Doctor 이슈 백로그

측정: `frontend`에서 `npm run doctor` (약 52~58 / 100).  
`.jsx` 잔상 finding이 섞일 수 있으므로 현재 `.tsx` 기준으로 재검증합니다.

## Done

| ID | 항목 | 조치 |
|----|------|------|
| RD-01 | unused-dependency | joy / x-date-pickers / array-move / js-cookie / carousel / sortable 제거 |
| RD-02 | Admin XSS | SafeHtml + DOMPurify |
| RD-03 | Admin 서버상태 | Recoil query 제거 → TanStack Query |
| RD-04 | MenuList key·a11y | `menuid` key, 로그아웃 Button onClick |
| RD-05 | array index key (일부) | AskDetail `fileid`, SingleTable `headCell.id` |
| RD-06 | Home alt / CTA aria | 슬라이더 alt, 다운로드 `aria-label` |

## Next

| ID | 규칙 | 우선 | 설명 | 상태 |
|----|------|------|------|------|
| RD-10 | click / static-element a11y | P2 | 잔여 interactive div | open |
| RD-12 | exhaustive-deps | P2 | effect deps 재검증 | open |
| RD-14 | only-export-components | P3 | locale / SecureStorage | open |
| RD-15 | unused-file / export | P3 | doctor `.jsx` 잔상 ignore | open |
| RD-16 | low-supply-chain-score | P2 | query-string / secure-web-storage 판단 | open |

## 작업 방식

1. `npm run doctor`로 갱신  
2. PR/커밋: `fix(rd-10): ...`  
3. 규칙 1~2개씩

```bash
cd frontend && npm run doctor
```
