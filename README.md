# JOGUN STUDIO — GAZU Editorial Renewal (2026-12-23 라이브 반영)

`https://misterjogun-stack.github.io/jogun-studio/` 의 전면 리디자인(GAZU 패션 에디토리얼 레퍼런스)입니다.
2026-12-23 사용자 승인 후 라이브 `main`에 반영했습니다.

### 2026-12-24 v6 — `ABYSS` 신규 로고 아트(풀컬러) + GAMES 홈 화면 추가 안내 바
- **ABYSS 카드 썸네일 `thumbs/abyss-v2.webp` (960×600)** — 사용자가 새로 준 정사각 로고 아트(1254×1254, 메탈릭 `ABYSS — DEEP SEA JIGGING` + 낚싯바늘 + 보트 + 참치)를 16:10 가로 키아트로 확장(원본 중앙 800×800 은 원본 픽셀 그대로, 좌우는 AI 아웃페인팅 후 페더 블렌드) → 리사이즈. 4:3 카드 중앙 크롭에서도 `A` 왼쪽 끝·낚싯바늘·`DEEP SEA JIGGING`·보트가 잘리지 않음. 캐시 방지로 새 파일명(`games.js` `thumb`) 사용, 기존 `thumbs/abyss.webp` 는 보존.
- **SIGNATURE COLLECTION 배너 `assets/signature-abyss.webp` (780×580)** — 같은 키아트를 **풀컬러**로 크롭(`src/index.src.html` img src 교체). `.banner-visual img` 의 `filter:grayscale(1)` 제거(`filter:none`) · 데스크톱 좌측 페이드 마스크 22%→15% · 모바일 `.banner-visual` 높이 `clamp(210px,54vw,320px)`→`clamp(240px,72vw,340px)` + 상단 페이드 26%→6% 로 로고가 잘리지 않게 조정. 캡션 `ABYSS · 2026 ↗`·링크 유지. 기존 `assets/signature-collection.webp` 는 보존.
- **GAMES 상단 홈 화면 추가 안내 바 (`.proj-tip`)** — GAMES 블록 제목 바로 아래·카드 위에 블루 소프트 칩 바: `📱 모든 게임은 브라우저 '공유 → 홈 화면에 추가' 후 전체화면으로 즐겨 주세요`. 모바일은 11.5px·패딩 축소.
- `dev/verify_abyss.py` 를 새 파일명·풀컬러 필터·안내 바 검사에 맞춰 갱신 (PASS 151 / FAIL 0).

### 2026-12-23 v5 — `ABYSS` 추가(메인 1번) + SIGNATURE COLLECTION 배너 교체
- **`ABYSS` 카드 추가 — GAMES 첫 번째(메인)** · `https://abyss-jigging.vercel.app/` (3D 선상 지깅, 새 창) · 태그 `3D JIGGING` · 설명 `수심·메탈지그·저킹 손맛의 3D 선상 지깅` · 썸네일 `thumbs/abyss.webp`(960×600 WebP · `downloads/abyss-ref/share.jpg` 1200×630 에서 크롭). 게임 순서 `ABYSS` → `AR STRIKE` → `펜싱` → `양몰이 울타리`.
- **문구·카운트** — 블랙 3단 스트립 GAMES `웹 & AR 게임 4종` · GAMES 블록 `웹 & AR 게임 4종` / `4 PROJECTS` · 전체 `7 PROJECTS` · 필터 `ALL 7 / SALON APPS 3 / GAMES 4` · 푸터 게임 이름 `ABYSS · AR STRIKE · …` · `<meta name="description">` 에 `ABYSS` 추가.
- **GAMES 그리드 4열** — `#game-grid` 를 `grid--3` → `grid--4` (`repeat(4,1fr)` · PC 4장 한 줄 · ≤1080 2열 · ≤860 모바일 2열).
- **시그니처 배너** — 이미지 `assets/signature-collection.webp`(780×580 모노크롬 · `share.jpg` 크롭 → 그레이스케일 + contrast 1.06 + brightness 1.02) 교체, 캡션 `ABYSS · 2026 ↗` · 배너 이미지와 캡션 모두 `https://abyss-jigging.vercel.app/` 새 창 링크(캡션은 라이트 칩 배경 · `.banner-in` 은 `pointer-events:none`, `.banner-copy` 만 `auto` 라 이미지 클릭이 링크에 닿음).

### 2026-12-23 v4 — `바다 손맛` 홈페이지 노출 제외 (다른 게임 교체 준비)
- **`바다 손맛` 카드 제외** — `games.js` `window.GAMES` 에서 `sonmat` 항목을 주석 처리해 보존(복원 시 주석만 풀면 됨 · `thumbs/sonmat.webp` · `games/sonmat/` 파일은 그대로 유지). 게임 3종 `AR STRIKE` · `펜싱` · `양몰이 울타리`.
- **문구·카운트** — 블랙 3단 스트립 GAMES `웹 & AR 게임 3종` · GAMES 블록 `웹 & AR 게임 3종` / `3 PROJECTS` · 전체 `6 PROJECTS` · 필터 `ALL 6 / SALON APPS 3 / GAMES 3` · `<meta name="description">` 에서 `바다 손맛` 문구 삭제.
- **GAMES 그리드 3열** — `#game-grid` 를 `grid--4` → `grid--3` (`repeat(3,1fr)`, ≤860 모바일 2열) 로 바꿔 3장이 자연스럽게 정렬됩니다.
- **시그니처 배너** — 이미지는 유지하고 파일명을 `assets/signature-sonmat.webp` → `assets/signature-collection.webp` 로 바꿔 페이지 소스에서 `sonmat` 문자열도 제거, `alt` / `figcaption` 에서 게임 이름을 빼 `SIGNATURE · 2026` 으로 정리.

### 2026-12-23 v3 반영 (사용자 요청 — 상품 사진 + 헤더·히어로·순서 개편)
- **JOGUN SELECT 상품 사진 5장** — 알리 제휴 링크 5종의 실제 상품 이미지를 `assets/select-01.webp` ~ `select-05.webp`(480×480 WebP)로 넣고, 각 카드를 `상단 정사각 썸네일 + 번호·카테고리·제목·VIEW ↗`(PC 5열 · ≤1080 3열) / `좌측 84~92px 정사각 썸네일 + 우측 정보`(≤860 1열 가로형)로 구성. `games.js` `JOGUN_SELECT.items[].img`.
- **헤더 중앙 `JOGUN` 워드마크 제거** — sticky 헤더는 `ALL | EDUCATION | SALON APPS | GAMES | SELECT` 탭과 우측 `▶ VOICE / SEARCH / INFO`만. 모바일은 도구 줄 + 탭 한 줄.
- **히어로 레이아웃 변경** — 인물 컷아웃(`assets/portrait-cutout.webp`)을 위에, 대형 `JOGUN` 타이포를 **겹침 없이 바로 아래**에 배치(플렉스 세로 흐름). 버튼 줄은 아래: `VIEW EDUCATION`(딥 앰버 → `#education`) · `EXPLORE ALL`(→ PROJECTS).
- **섹션 순서 재배치**: ① `EDUCATION` → ② `SALON APPS`(3종) → ③ `GAMES`(현재 3종 · v3 당시 4종) → ④ `JOGUN SELECT` → `SIGNATURE COLLECTION` 배너 → 인포 스트립 → 푸터. 블랙 3단 스트립도 `EDUCATION → SALON APPS → GAMES`. `PROJECTS`(`#best`)가 SALON APPS(3열) · GAMES(3열) 두 블록으로 나뉘고, 상단 필터 탭은 `ALL 6 / SALON APPS 3 / GAMES 3` + 실시간 검색을 필터링합니다.

### 2026-12-23 1차 반영 (v3에서 히어로·버튼·순서 일부 변경)
- **카드 7장 기본 컬러** — `BEST OF JOGUN` 썸네일의 모노크롬 필터 제거(호버 시 은은한 확대만 유지). 히어로·블랙 3단 스트립·쿨 그레이 배너는 흑백 무드 그대로.
- **모바일 히어로 컷아웃 하단 flush** — ≤860px 에서 컷아웃(`IMG_5994`) 하단이 검은 3단 스트립 상단에 빈 틈 없이 맞닿음. 히어로 바(CTA)는 사진 위 오버레이(파란 `PLAY NOW` 버튼 + 흰 `EXPLORE ALL` 칩), `STUDIO / COLLECTION / 2026` 메타는 우상단으로 이동.
- **매장·블로그 흔적 제거** — 네이버 블로그 링크·매장명·지역명 문구를 모두 삭제. 리틀리 링크·텍스트도 전부 제거(상단 공지 바는 `GITHUB`만, 푸터는 `@soowan_jg` · `협업·배너 문의` · `© 2026 JOGUN STUDIO`).
- **타이포 위계 + 포인트 컬러 4축** — 게임 = 일렉트릭 블루 `#2563EB`(태그 필 `#EFF6FF`·배지·탭 언더라인·스트립 라인), 살롱 앱 = 테라코타 `#C2410C`(태그 필 `#FFF7ED`), 아이롱펌 교육 = 딥 앰버 `#B45309`(라이트 `#F59E0B`), JOGUN SELECT = 포레스트 그린 `#15803D`, 방문자 LIVE 도트 = 그린 `#16A34A`, `▶ VOICE` 재생 중 = 블루 파형.
  카드 제목 18px/800/`-0.02em` `#0B0B0B`, 설명 13.5px/400/`#4B5563`/자간 `0`, 스트립 타이틀 16~18px/800/`#FFFFFF`, 스트립 설명 `#C8C8C4`/자간 `0`, 섹션 카운트는 블루 필.
- **EDUCATION 섹션 + 상단 `EDUCATION` 탭 + 블랙 3단 스트립 3번째 `EDUCATION`** — `IRON PERM ARCHIVE` / 4과정(BASIC·MASTER·PRIVATE·REVIEW) 2×2 카드(모바일 1열) · 검은 준비물/비용 안내 바 · CTA 3개(`클래스 신청하기` → `https://ironperm.netlify.app/` · `@soowan_jg 로 문의` · `교육 안내 보기` → 인스타 게시물). 데이터는 `games.js` 의 `JOGUN_EDU`.
- **JOGUN SELECT 섹션 + 상단 `SELECT` 탭** — 직접 써보고 추천하는 아이템 5종(제휴 링크 · 새 탭 · `rel="noopener noreferrer sponsored"` · `select_content` 이벤트) + 하단 제휴 안내 문구. 데이터는 `games.js` 의 `JOGUN_SELECT`.
- **OG 공유 미리보기** — `assets/og-jogun-studio.jpg` (1200×630, `dev/make_og.py` 로 히어로 캡처). `<head>` 에 `og:title/description/url/image` · `twitter:card=summary_large_image` · `twitter:image` 절대 경로 세팅.
- **푸터 `협업·배너 문의`** — `@soowan_jg` 인스타 DM으로 연결(공개 이메일·mailto 없음 · `select_content` 이벤트 기록).
- **공개 카드 클릭 수 배지 없음** — 카드별 공개 카운터(Tallywire `item-*`)는 쓰지 않습니다. 클릭 집계는 GA `select_content`(비공개)와 상단 공지 바의 총 방문자 수(`jogun-studio-misterjogun/home`)만 유지.

## 구성 (위 → 아래)

1. **공지 바** (`#0B0B0B`) — `FREE TO PLAY · WEB & AR GAMES + SALON TOOLS` / `• 누적 N명 방문`(Tallywire) · `GITHUB`
2. **메인 헤더** (sticky, `#ECEBE7`) — `ALL` / `EDUCATION` / `SALON APPS` / `GAMES` / `SELECT` · 오른쪽 `▶ VOICE` / `SEARCH` / `INFO` (중앙 워드마크 없음)
3. **히어로** — 위에 `IMG_5994` 흑백 포트레이트 컷아웃(`assets/portrait-cutout.webp`) · 그 바로 아래 대형 `JOGUN` 타이포(겹침 없음) · `PLAY & TOOLS / THAT MOVE / WITH YOU.` · 아래 버튼 줄 `VIEW EDUCATION`(딥 앰버 → `#education`) / `EXPLORE ALL`(→ PROJECTS) · `STUDIO / COLLECTION / 2026`
4. **블랙 3단 카테고리 스트립** — `EDUCATION`(딥 앰버, `→ #education` 스크롤) · `SALON APPS`(테라코타, `#salon` 필터) · `GAMES`(블루, `#games` 필터)
5. **EDUCATION** (`#F2F0EA`) — `IRON PERM ARCHIVE` / `EDUCATION` / `정석을 이해하고, 경험으로 뒤집는다.` · 핵심 문구 · 4과정 2×2(모바일 1열) · 검은 준비물·비용 바 · CTA 3개(앰버 `클래스 신청하기` 메인)
6. **PROJECTS** (`#F8F7F4`, `#best`) — `PROJECTS` + 프로젝트 수(`#result-count`, 7) + 실시간 검색 · **`SALON APPS` 블록**(`#salon`, 3열 3장: Mix lab·ZeroBalance·ZEROCOUNT) → **`GAMES` 블록**(`#games`, 4열 4장: ABYSS·AR STRIKE·펜싱·양몰이 울타리). 기본 컬러 썸네일 · 카테고리 컬러 태그 필/배지 · 필터(ALL 7 / SALON APPS 3 / GAMES 4) · 빈 결과 상태
7. **JOGUN SELECT** (`#ECEBE7`, `#select`) — `JOGUN SELECT` / `직접 써보고 추천하는 아이템` / `5 PICKS` · 상품 사진 카드 5종(PC 5열 · ≤1080 3열 · ≤860 1열 가로형) · 제휴 안내 문구
8. **쿨 그레이 스플릿 배너** (`#D2D3D0`) — `SIGNATURE COLLECTION` / 초대형 `JOGUN STUDIO` / `VIEW PROJECTS` · 모노크롬 시그니처 비주얼(`assets/signature-collection.webp` · ABYSS 장면 · 캡션 `ABYSS · 2026 ↗` → `https://abyss-jigging.vercel.app/` 새 창)
9. **4단 아이콘 인포 스트립** (`#F1F0EC`) — `FREE ACCESS` · `MOBILE READY` · `SALON TESTED` · `PROTECTED CODE`
10. **블랙 푸터** — `JOGUN STUDIO` 워드마크 · `@soowan_jg` / `협업·배너 문의` · `© 2026 JOGUN STUDIO` · 게임 이름 나열

## 폴더

```
jogun-studio-gazu/
├─ index.html              배포용 (앱 스크립트 난독화) ← dev/build.py 산출물
├─ games.js                ★ 데이터: 필터(JOGUN_CATS) · 카드(GAMES) · 스트립(JOGUN_STRIP) · 연락처 · JOGUN_VOICE · JOGUN_EDU · JOGUN_SELECT
├─ assets/
│   ├─ portrait-cutout.webp      히어로 컷아웃 (1320×1658)
│   ├─ signature-collection.webp 배너 모노크롬 비주얼 (780×580 · ABYSS 소재)
│   ├─ strip-games / strip-salon / strip-education.webp  스트립 4:5 썸네일 (240×300)
│   ├─ select-01.webp ~ select-05.webp  JOGUN SELECT 상품 사진 (480×480 정사각)
│   ├─ og-jogun-studio.jpg       OG 공유 썸네일 (1200×630 · JPEG q86 · ~49KB)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (ElevenLabs JOGUN 복제 보이스 · 3.6초)
│   └─ fonts/pretendard-{500,700,900}-latin.woff2  라틴 디스플레이 폰트 서브셋 (~23KB×3)
├─ thumbs/*.webp            카드 썸네일 (ABYSS = thumbs/abyss.webp · 960×600)
├─ games/                   기존 게임 번들 (AR STRIKE 보호 빌드 포함)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · obfuscate.js · obf.json · make_og.py · verify.py · verify_updates.py · verify_hub.py · verify_v3.py · assets-src/
├─ shots/                   검증 스크린샷 (로컬 · dev/는 저장소에 안 올라감)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열에 한 항목 추가/삭제 (`id, title, cat, tag, desc, thumb, url, source`). `cat` 은 `games` 또는 `salon`. 카드 수가 바뀌면 `JOGUN_STRIP` 의 GAMES·SALON 설명 숫자, `src/index.src.html` 의 `#result-count`·`#games-count`·`.proj-sub` 초기값과 `#game-grid` 의 `grid--3`/`grid--4` 클래스를 함께 맞춥니다.
- **제외한 `바다 손맛` 되살리기**: `games.js` `GAMES` 안의 `sonmat` 주석을 풀고, `JOGUN_STRIP` GAMES desc 와 `src/index.src.html` 의 GAMES 숫자·`PROJECTS` 카운트를 하나 올린 뒤 `python3 dev/build.py` (파일 `thumbs/sonmat.webp` · `games/sonmat/` 보존).
- **ABYSS 카드·배너**: `games.js` 의 `abyss` 항목(`id 'abyss'` · `tag '3D JIGGING'` · `url https://abyss-jigging.vercel.app/` · `source 'external'`). 배너 이미지는 `assets/signature-collection.webp` 파일만 바꾸면 되고 캡션·링크는 `src/index.src.html` 의 `.banner-visual` 블록.
- **EDUCATION 문구·과정·CTA**: `games.js` 의 `JOGUN_EDU` (`eyebrow, title, tagline, lead, courses[], prep, cost, ctas[]`).
- **JOGUN SELECT 아이템·링크·사진**: `games.js` 의 `JOGUN_SELECT` (`items[]` — `id, tag, title, img, url`, 선택 `alt`, `disclaimer`). `img` 는 480×480 정사각 WebP(흰 배경 상품 사진).
- **스트립 문구·링크**: `JOGUN_STRIP` (`action: 'filter' | 'card' | 'scroll'`). `scroll` 은 `#target` 섹션으로 이동.
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다.
- **OG 썸네일 다시 만들기**: `python3 dev/make_og.py` (히어로를 1200×630 으로 캡처해 `assets/og-jogun-studio.jpg` 갱신).
- **디자인 수정 후 재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify_v3.py          # v3 전수 검증 (로컬)
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify_v3.py https://misterjogun-stack.github.io/jogun-studio/ --prefix live- --shots-dir shots
  ```
  ※ `verify.py` · `verify_updates.py` · `verify_hub.py` 는 v3 이전(BEST OF JOGUN · 헤더 워드마크 · PLAY NOW) 기준의 기록용 스크립트입니다.
  ※ `verify_v3.py` 는 v3 시점(게임 4종 · select-03.webp) 기준, `verify_remove_sonmat.py` 는 v4 시점(게임 3종 · 바다 손맛 0건) 기준이라 현재는 **`verify_abyss.py`**(v5 · ABYSS 메인 1번 · 게임 4종 · 배너 ABYSS · 바다 손맛 0건)를 사용합니다:
  ```bash
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify_abyss.py --prefix local-
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify_abyss.py https://misterjogun-stack.github.io/jogun-studio/ --prefix live- --shots-dir shots
  ```

## 수정 후 배포

```bash
cd /workspace/jogun-studio-gazu
python3 dev/build.py       # src/index.src.html → index.html 재빌드 (난독화)
git add -A && git commit -m "…"
git push origin main       # GitHub Pages(misterjogun-stack.github.io/jogun-studio) 자동 배포 (1~2분)
```

- 주의: `games/ar-strike.html` 은 도메인 잠금(`misterjogun-stack.github.io`)이 걸려 있어 `ship.page` 미리보기에서는 실행되지 않습니다. 라이브(`misterjogun-stack.github.io/jogun-studio/`)에서 정상 동작합니다.

## 자산 생성 기록 (재현용)

- **JOGUN SELECT 상품 사진 (v3)**: 각 알리 제휴 링크의 실제 상품 페이지에서 받은 대표 이미지(og:image / 갤러리) → 480×480 정사각 WebP(q86)로 저장.
  · `select-01` 열펌용 U자형 절연 클립(`1005011802346356` 갤러리 `S5ff6fe2b…`)
  · `select-02` 블루인쇼어 루어 낚싯대(`1005006967488383` 갤러리 `S1f88f263…`)
  · `select-03` 아이롱 뿌리직펌용 아이템(`1005005996954962` og `Sb602dc81…`, 링크 시점 대표 이미지 · 현재 판매 페이지 KR 미노출)
  · `select-04` 다운펌 / 열펌 페이퍼(`1005009463208915` 갤러리 `S74f18f2b…`)
  · `select-05` 마그네틱 넥 마운트(`1005006455949937` 갤러리 `S935c6f6…`)
- 컷아웃: `rembg` `u2net_human_seg` → 13px 원형 erode → alpha^1.8 → GaussianBlur 1.2 → 톤 `rgb^0.78 × 1.02` → webp(q90). 원본: `attachments/2026-12-20/IMG_5994-2298be564ebc4ef3b578700601e945ea.jpg`, `dev/assets-src/portrait-cutout.png`.
- 배너 비주얼 (v5): `/workspace/downloads/abyss-ref/share.jpg`(1200×630) → 780:580 비율 크롭 `(176,0)-(1023,630)` → 그레이스케일 + contrast 1.06 + brightness 1.02 → webp(q88). (v1~v4: `jogun-games/shots/_sonmat/04-mid.png` 크롭 → 같은 톤)
- ABYSS 카드 썸네일 (v5): 같은 `share.jpg` → 높이 600 리사이즈(1143×600) → 가운데 960×600 크롭 → webp(q86 · 56KB).
- 스트립 썸네일: `thumbs/fencing.webp`(중앙), `thumbs/mixlab.webp`(오른쪽 패널), `thumbs/ar-strike.webp`(중앙) → 4:5 그레이스케일 240×300 webp(q86).
  `strip-education.webp` 는 완성 애프터 원본 `attachments/2026-11-25/IMG_5024-…mp4` 26초 프레임 → 크롭 `(0,380)-(720,1280)` → 4:5 그레이스케일 240×300 webp(q86, contrast 1.06).
- OG 썸네일: `dev/make_og.py` — 1200×630 뷰포트에서 공지 바·헤더 숨기고 히어로 스테이지 높이 630px, 메타는 우상단으로 → JPEG q86.
- 보이스: ElevenLabs `조군TV` · `JOGUN`(IVC) · Eleven Multilingual v2 → `downloads/ElevenLabs_2026-12-23T03_21_29_JOGUN_ivc_sp106_s45_sb77_se24_m2.mp3` → 앞 0.10초·뒤 0.19초 무음 정리 + 15ms 페이드 → `assets/jogun-voice-intro.mp3` (3.600초, 58,557B).
- 폰트: Pretendard 500/700/900 → `pyftsubset --unicodes="U+0020-007E,U+00A0-00FF" --flavor=woff2` 라틴 서브셋.
