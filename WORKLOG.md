# 프로젝트 작업 기록 (`wow-chronicles`)

이 문서는 `wow-chronicles`(월드 오브 워크래프트 직업별 공략 및 PvE 컨텐츠 아카이브)의 작업 히스토리와 핵심 결정 사항을 기록합니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)
- **라이브 URL**: https://redsunset.github.io/wow-chronicles/
- **메인 허브**: https://redsunset.github.io/
- **주요 파일**:
  - `index.html`: **아제로스 공략 서고** 메인 페이지 (Retail 메인 + Forever·Classic 서브 3단 진입 허브)
  - `retail/index.html`: **Retail (메인)** 공략 서고 및 확장팩 아카이브 진입점
  - `retail/journal/`: **Retail 전 확장팩 던전 도감** (`index.html`, `journal.css`, `data/era1~era4*.js` — 오리지널 ~ 한밤 12개 확장팩 전체 지역·던전 및 60개 공격대·429명 보스 로스터 통합 검색)
  - `forever/index.html`: **Forever (2026.11 오픈 · 서브)** 공략 서고
  - `classic/index.html`: **Classic (서브)** 공략 서고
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
- **Retail 전 확장팩 던전 도감 구축 및 가독성(WCAG AAA) 개선** (`651cc56`):
  - `retail/journal/`에 오리지널부터 한밤(Midnight)까지 12개 확장팩의 주요 지역·던전·공격대 정보를 탐색·검색할 수 있는 와우 던전 도감 페이지 구축.
  - 전 확장팩 포인트 컬러를 WCAG AAA(7:1 이상)로 보정하고, 제목(`Cinzel` + `Noto Serif KR`)과 본문·목록(`Noto Sans KR`) 폰트를 분리해 장시간 읽기 피로도 개선.
  - 버전명 뒤 불필요한 괄호 한글 병기(`(본섭)`, `(포에버)`, `(클래식)`) 제거.
- **던전 도감 전체 데이터 확장 (축소 제거)**:
  - 데이터를 4개 시대별 모듈(`retail/journal/data/era1~era4*.js`)로 분리하고, 전 확장팩의 모든 지역·던전을 개별 항목으로 확장.
  - 총 **60개 공격대 · 429명 전체 네임드 보스 로스터** 표시 및 보스명 기준 전 확장팩 통합 검색 지원.

---

## 3. 향후 작업 예정 (To-Do)

- [x] 버전별 하위 공략 페이지 구조 설계 (`Retail` 메인 / `Forever` · `Classic` 서브 + 확장팩 아카이브)
- [x] Retail 전 확장팩 던전 도감(`/retail/journal/`) 구축 및 가독성 개선
- [ ] 첫 공략 문서 템플릿 생성 및 Retail(한밤) / Forever 첫 공략 글 작성
