# 프로젝트 작업 기록 (`wow-chronicles`)

이 문서는 `wow-chronicles`(월드 오브 워크래프트 직업별 공략 및 PvE 컨텐츠 아카이브)의 작업 히스토리와 핵심 결정 사항을 기록합니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)
- **라이브 URL**: https://redsunset.github.io/wow-chronicles/
- **메인 허브**: https://redsunset.github.io/
- **주요 파일**:
  - `index.html`: **아제로스 공략 서고** 메인 페이지 (Retail 메인 + Forever·Classic 서브 3단 진입 허브)
  - `retail/index.html`: **Retail (본섭 · 메인)** 공략 서고 및 확장팩별 아카이브(`Expansion Archives`)
  - `forever/index.html`: **Forever (2026.11 오픈 · 서브)** 공략 서고
  - `classic/index.html`: **Classic (클래식 · 서브)** 공략 서고
  - `assets/edition.css`: 버전별 하위 페이지 공통 스타일시트 (CSS 변수 기반 테마 스왑 지원)
  - `og-image.jpg`: SNS 공유용 Open Graph 배너 이미지 (`1344×756`)
  - `WORKLOG.md` / `docs/archive/README.md` / `AGENTS.md`: 작업 이력 및 에이전트 관리 규칙

---

## 2. 작업 이력 (Timeline)

### `2026-12-10` — 초기 구축 및 모바일·SNS 최적화
- **저장소 분리 및 GitHub Pages 활성화** (`0cd7633`): `redsunset.github.io`와 역할을 분리해 WoW 공략 전용 저장소 생성, 한밤(Midnight) 테마 적용 및 GitHub Pages 배포.
- **파비콘·모바일·SNS 공유 최적화**:
  - 일식 SVG 파비콘 및 모바일 상단 여백·버튼 터치 영역·파티클 경량화(`75 → 35`, `prefers-reduced-motion` 대응) 적용.
  - 전용 OG 썸네일(`og-image.jpg`) 생성 및 Open Graph / Twitter Card / Canonical 메타 태그 추가.
- **독립 작업 기록 체계 구축** (`0ed5564`): `AGENTS.md`, `WORKLOG.md`, `docs/archive/README.md` 생성.
- **Retail(메인) · Forever · Classic(서브) 버전별 구조 개편** (`79ce3ea`):
  - 메인 타이틀을 확장팩 중립 명칭(`아제로스 공략 서고`)으로 변경하고, 상단 와이드 메인 카드(Retail) + 하단 2단 서브 카드(Forever · Classic) 계층 구조 적용.
  - `/retail/`, `/forever/`, `/classic/` 하위 페이지와 공통 스타일시트(`assets/edition.css`) 생성 및 상단 버전 전환 탭(`Retail ★ · Forever · Classic`) 추가.
  - Retail 하단에 **확장팩별 아카이브(`Expansion Archives`)** 섹션을 마련해 확장팩 종료 시 지난 공략을 하부 칸(예: `/retail/midnight/`)으로 이관하고, 새 확장팩은 CSS 테마 변수만 교체하는 운영 구조 확립.

---

## 3. 향후 작업 예정 (To-Do)

- [x] 버전별 하위 공략 페이지 구조 설계 (`Retail` 메인 / `Forever` · `Classic` 서브 + 확장팩 아카이브)
- [ ] 첫 공략 문서 템플릿 생성 및 Retail(한밤) / Forever 첫 공략 글 작성
