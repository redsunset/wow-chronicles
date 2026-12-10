# 프로젝트 작업 기록 (`wow-chronicles`)

이 문서는 `wow-chronicles`(월드 오브 워크래프트 직업별 공략 및 PvE 컨텐츠 아카이브)의 작업 히스토리와 핵심 결정 사항을 기록합니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)
- **라이브 URL**: https://redsunset.github.io/wow-chronicles/
- **메인 허브**: https://redsunset.github.io/
- **주요 파일**:
  - `index.html`: 한밤(Midnight) 테마 기반 WoW 공략 서고 메인 페이지 (직업별 공략 / PvE 컨텐츠 / 애드온·실전 팁)
  - `og-image.jpg`: SNS 공유용 Open Graph 배너 이미지 (`1344×756`)
  - `WORKLOG.md` / `docs/archive/README.md` / `AGENTS.md`: 작업 이력 및 에이전트 관리 규칙

---

## 2. 작업 이력 (Timeline)

### `2026-12-10` — 초기 구축 및 모바일·SNS 최적화
- **저장소 분리 및 GitHub Pages 활성화** (`0cd7633`): `redsunset.github.io`와 역할을 분리해 WoW 공략 전용 저장소 생성, 한밤(Midnight) 테마 적용 및 GitHub Pages 배포.
- **파비콘·모바일·SNS 공유 최적화**:
  - 일식 SVG 파비콘 및 모바일 상단 여백·버튼 터치 영역·파티클 경량화(`75 → 35`, `prefers-reduced-motion` 대응) 적용.
  - 전용 OG 썸네일(`og-image.jpg`) 생성 및 Open Graph / Twitter Card / Canonical 메타 태그 추가.
- **독립 작업 기록 체계 구축**: `AGENTS.md`, `WORKLOG.md`, `docs/archive/README.md` 생성.

---

## 3. 향후 작업 예정 (To-Do)

- [ ] 하위 공략 페이지 구조 설계 (`직업별 공략`, `PvE 컨텐츠`, `애드온 · 실전 팁` 링크 연결)
- [ ] 첫 직업 공략 또는 PvE(레이드·쐐기) 공략 문서 작성
