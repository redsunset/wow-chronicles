# 프로젝트 작업 기록 (`wow-chronicles`)

이 문서는 `wow-chronicles`(월드 오브 워크래프트 직업별 공략 및 PvE 컨텐츠 아카이브)의 작업 히스토리와 핵심 결정 사항을 기록합니다.

---

## 1. 프로젝트 개요

- **저장소**: [`redsunset/wow-chronicles`](https://github.com/redsunset/wow-chronicles)
- **라이브 URL**: https://redsunset.github.io/wow-chronicles/
- **메인 허브**: https://redsunset.github.io/
- **주요 파일**:
  - `index.html`: **아제로스 공략 서고** 메인 페이지 (Retail 메인 + Forever·Classic 서브 3단 진입 허브)
  - `retail/index.html`: **Retail (메인)** 공략 서고, 확장팩 아카이브 진입점 및 와우 핵심 참고 사이트(`Essential Resources`)
  - `retail/classes/`: **Retail 13개 직업 · 40개 전문화 전체 공략 허브 및 직업별 상세 공략** (`index.html`, `classes.css`, `guide.css`, `data.js`, 전 13개 직업 `warrior/ ~ evoker/index.html` — Midnight 신규 악마사냥꾼 `포식` 포함)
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
- **던전 도감 전체 데이터 확장 (축소 제거)** (`533c55b`, `aab1d7f`):
  - 데이터를 4개 시대별 모듈(`retail/journal/data/era1~era4*.js`)로 분리하고, 전 확장팩의 모든 지역·던전을 개별 항목으로 확장.
  - 총 **60개 공격대 · 429명 전체 네임드 보스 로스터** 표시, 보스명 기준 전 확장팩 통합 검색 지원 및 공격대 그리드·캐시 버스팅 안정화.
- **Retail 13개 직업 허브 및 와우 핵심 참고 사이트 추가** (`ac341d9`):
  - `retail/classes/`에 13개 직업 · 39개 전문화 공략 허브(역할군 필터 + WCAG AA/AAA 직업 컬러 + 추후 공략 URL 추가 시 자동 활성화 구조) 구축.
  - `retail/index.html`에 와우 핵심 참고 사이트 섹션 추가.
- **첫 주력 직업(마법사) 표준 공략 및 전체 사이트 접기/펼치기 UX 적용** (`6bf9903`, `e8b3d70`, `31ea37f`):
  - 전 직업 재사용 표준 스타일(`retail/classes/guide.css`) 및 **마법사 (`retail/classes/mage/`)** 비전·화염·냉기·레벨링/원클릭 복사 매크로 공략 작성, 13개 직업 허브에 링크 연결.
  - 13개 직업 공식 클래스 아이콘 및 마법사 공략 내 69개 스킬에 **Wowhead 공식 아이콘 + 실시간 한국어 마우스오버 툴팁** 적용.
  - 전문화별 **Wowhead 한국어 인게임 특성 트리 임베드** + **레이드/신화+ 쐐기 추천 빌드 전환 버튼**(Wowhead 이론 + Archon 메타 교차 검증) + **인게임 코드 복사 / 커스텀 코드 붙여넣기 미리보기** 구현.
  - 페이지 성격에 맞춘 접기/펼치기 UX 통일: 직업 공략 섹션(기본 펼침 + 모두 접기/펼치기), 던전 도감 공격대 로스터(기본 접힘 + 모두 펼치기), 참고 사이트(기본 접힘).
  - 참고 사이트 27개 전수 리다이렉트·접속 검증 실시 — 외부 도박 스팸으로 리다이렉트된 `warcraftpriests.com` 제거 및 안전 검증 완료 사이트 확장.
- **마법사 전 전문화 특성 코드 Midnight 12.1.7 검증 및 마크업 보완**:
  - `retail/classes/mage/index.html`의 비전(성난태양·주문술사 4종), 화염(성난태양·서리불꽃 3종), 냉기(주문술사 레이드/쐐기 뒤바뀜 수정 포함 4종) 추천 특성 코드를 최신 Midnight 12.1.7 검증 문자열로 통일.
  - 레벨링·매크로 섹션 `<details>` 닫힘 태그 오류 수정 및 브라우저 동작 검증 완료.
- **Retail 나머지 12개 직업 공략 전수 구축 (13개 직업 · 40개 전문화 100% 완성)**:
  - 전사·성기사·사냥꾼·도적·사제·죽음의 기사·주술사·흑마법사·수도사·드루이드·악마사냥꾼(한밤 신규 전문화 `포식(Devourer)` 포함)·기원사까지 전 직업 표준 공략 페이지 작성 및 허브(`data.js`) 전체 연결 완료.
  - 전 직업·전 전문화 추천 특성 코드를 `chrome_devtools`로 Method Midnight 12.1.7 최신 가이드에서 직접 추출·검증하고, 로컬 브라우저 자동 테스트(탭 전환·프리셋·iframe·매크로) 전수 통과 후 직업별 순차 커밋·푸시 완료.
  - 악마사냥꾼 신규 전문화 **포식(Devourer)**에 Method Midnight 12.1.7 기준 스탯 우선순위(`지능 > 특화 > 가속 ≥ 치명타`), 말살자 오프닝, 평시/공허 탈태 단일·광역 딜사이클 및 Wowhead 공식 스킬 툴팁 보강 (`a43c83d`).

---

## 3. 향후 작업 예정 (To-Do)

- [x] 버전별 하위 공략 페이지 구조 설계 (`Retail` 메인 / `Forever` · `Classic` 서브 + 확장팩 아카이브)
- [x] Retail 전 확장팩 던전 도감(`/retail/journal/`) 구축 및 가독성 개선
- [x] Retail 13개 직업 허브(`/retail/classes/`) 및 핵심 참고 사이트 섹션 구축
- [x] 첫 주력 직업(마법사) 공략 표준 템플릿 작성 및 사이트 전반 접기/펼치기 UX 적용
- [x] Retail 13개 직업 · 40개 전문화 전체 공략 구축 완료 (Midnight 12.1.7 검증 특성 코드 포함)
- [ ] Retail(한밤) 레이드·쐐기 실전 공략 및 Forever / Classic 첫 실전 공략 추가
