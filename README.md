# JOGUN STUDIO — FULLSCREEN CINEMA · LIGHT (2026-12-24 v8.1 · 공식 메탈 로고·파비콘)

`https://misterjogun-stack.github.io/jogun-studio/` 의 풀스크린 시네마(v7)를 **환하고 시원한 라이트 톤**으로 바꾼 v8 입니다.
2026-12-24 사용자가 시안 6종 중 **🎬 4번 · 풀스크린 시네마** 를 최종 확정한 뒤, 라이브를 보고 "너무 어두워"라며 라이트 전환과 문구 정리를 요청해 반영했습니다. 레이아웃·타이포 위계·여백·섹션 구성은 v7 그대로입니다.

### 2026-12-24 v8 — LIGHT CINEMA
- **무드** — 오프화이트 `#F6F8FB` / 화이트 `#FFFFFF` 교차 섹션 · 잉크 네이비 `#0F172A` · 보조 `#475569` · 뮤트 `#5F6F86`(`#64748B`는 `#F6F8FB`에서 4.47:1로 AA에 살짝 못 미쳐 한 단계 진하게 보정) · 헤어라인 `#E2E8F0` 1px · 바다 포인트 `#0369A1` · 카드 `#FFFFFF` + 미세 그림자 · `Noto Serif KR` 세리프 디스플레이 / `Pretendard` 라틴 디스플레이.
- **상단 내비 (fixed · 화이트 프로스트)** — `rgba(255,255,255,.82)` + `backdrop-filter: blur(12px) saturate(1.4)` · 얇은 하단 보더 · 진한 잉크 텍스트 · 깔끔한 `▶ VOICE` 버튼(`assets/jogun-voice-intro.mp3` 실제 재생/정지, 재생 중엔 잉크 필). 스크롤하면 `rgba(255,255,255,.93)` + 옅은 그림자. 좁은 화면(≤820)에선 워드마크 + `▶ VOICE`만.
- **히어로 (풀블리드 ABYSS · 라이트 프로스트)** — `thumbs/abyss-v2.webp`(960×600 풀컬러, `filter:none`)의 파란 하늘·바다를 그대로 살리고, 무거운 어두운 스크림을 걷어냈다. 왼쪽 아래 텍스트 영역만 밝은 화이트/스카이블루 프로스트 그라데이션으로 부드럽게 띄워 **잉크 텍스트**(가독성 WCAG AA 실측 통과 — `dev/check_contrast.py`) → **JOGUN 흑백 프로필**(`assets/portrait-cutout.webp`, 흰 링 원형) · `아이롱펌 강사` · 브랜드 한 줄 소개 → `NOW PLAYING — BROWSER · FREE` · `ABYSS — 3D DEEP SEA JIGGING` · `플레이하기 ↗`(잉크 필 버튼 → `https://abyss-jigging.vercel.app/`) · 세로 `SCROLL` 큐. 모바일은 밝게 블러된 배경 + 아래로 페이드되는 라이트 프로스트.
- **크레딧 스트립** — `JOGUN STUDIO — ARCHIVE 2026` · `아이롱펌 강사` · `EDUCATION · SALON APPS · GAMES · SELECT`.
- **01 EDUCATION** — `EDUCATION — IRON PERM ARCHIVE` 키커 + 세리프 `정석을 이해하고, 경험으로 뒤집는다.` + 리드 + **JOGUN 인물 사진 단독**(`portrait-cutout.webp`, 고스트 `01`, 부드러운 화이트/스카이 헤일로, 하단 캡션 `JOGUN / IRON PERM INSTRUCTOR`만) → **4과정 2×2**(흰 카드 · `BASIC 베이직 교육` · `MASTER 마스터클래스 (3회)` · `PRIVATE 1:1 개인레슨 (1~2회)` · `REVIEW 재교육 과정 (1회)`) → `PREP` 준비물 / `FEE` 비용 바 → CTA 3개(`클래스 신청하기` → `https://ironperm.netlify.app/` · `@soowan_jg 로 문의` → 인스타 `@soowan_jg` · `교육 안내 보기` → `https://www.instagram.com/p/DbVBSSnEqqv/`).
  - v8 추가 변경: 고객 뒷모습 스틸(`strip-education.jpg`)과 `FIG. 01 — MASTER CLASS` 캡션을 EDUCATION에서 **완전히 제거**(파일 자체는 저장소에 보존, 페이지에서 미참조). 인물 사진 단독 + `JOGUN / IRON PERM INSTRUCTOR` 캡션만.
- **02 SALON APPS** — 화이트 밴드 · `1인 미용실의 세 가지 도구.` · 3열 필름 스틸 `Mix lab`(A·01) · `ZeroBalance`(A·02) · `ZEROCOUNT`(A·03) — 밝은 프레임 + 1px 보더 + 부드러운 그림자.
- **03 GAMES** — 오프화이트 밴드 · `깊은 바다, 카메라, 타이밍, 그리고 목장 위에서.` · 상단 안내 바(연한 스카이 블루 `#EFF8FF` · `#BEE3F8` 보더 · `📱 모든 게임은 브라우저 '공유 → 홈 화면에 추가' 후 전체화면으로 즐겨 주세요`) · **`ABYSS` 메인 와이드 스틸**(G·01, 풀컬러 `thumbs/abyss-v2.webp`, 하단에 흰 프로스트 + 잉크 텍스트 + `PLAY ↗`, 새 창 `https://abyss-jigging.vercel.app/`) + 아래 3열 스틸 `AR STRIKE`(G·02, `./games/ar-strike.html` · 보호 빌드) · `펜싱`(G·03, `./games/fencing.html`) · `양몰이 울타리`(G·04, `./games/sheep-fence/`).
- **04 JOGUN SELECT** — 화이트 밴드 · `직접 써보고 추천하는 아이템` · 5 PICKS 5열(≤1080 3열 · ≤760 2열) · 알리 제휴 링크 5종 그대로(`rel="noopener noreferrer sponsored"`, 새 창, `data-track` `select_content`), **03번 `뿌리직펌 · 옆머리 프레스 집게` = `https://s.click.aliexpress.com/e/_c3T0sWD4` · `assets/select-03.jpg`** · 하단 제휴 고지 문구. 상품 사진은 밝은 프레임 + 1px 보더 + 그림자.
- **푸터** — 오프화이트 · `JOGUN STUDIO` · 무료 문구 · `@soowan_jg` / `협업·배너 문의`(인스타 DM 링크 · `select_content` `collab`, 공개 이메일 0건) · `© 2026 JOGUN STUDIO` · 게임 이름 나열 · **조용한 방문자 수 1줄**(`누적 N명 방문` · Tallywire `jogun-studio-misterjogun/home` · 세션당 1회만 `hit`, 로컬은 `get`만).
- **문구 정리** — 역할 표기를 히어로·크레딧 스트립·메타 전반에서 **`아이롱펌 강사` 하나로 통일**(다른 역할 수식어 전부 제거). 금지어 0건: `수완손으로완성하다`, `word008sky`, `광주 수완`, `수완`, `litt.ly`, `바다 손맛`, `sonmat`, `mailto:`.
- **추적·보호** — `Google Analytics` `GTM-P8JQVBX9` 유지, `[data-track]` 클릭 시 `select_content` 이벤트(히어로 `hero-abyss` · 살롱 앱 · 게임 `abyss`/`ar-strike`/… · 교육 CTA 3개 · SELECT `select-*` · 푸터 `footer-collab`). 앱 스크립트 난독화(`dev/build.py`)와 `games/ar-strike.html` 도메인 잠금(`misterjogun-stack.github.io`)은 그대로.
- **OG 공유 썸네일** — `assets/og-jogun-studio.jpg`(1200×630)를 밝아진 라이트 히어로 기준으로 재캡처(`dev/make_og.py`). `og:`/`twitter:` 메타 태그 유지, `theme-color` `#F6F8FB`.
- **정리** — 예전 SIGNATURE COLLECTION 배너·4단 인포 스트립·필터/검색 탭·블랙 3단 스트립은 시네마 레이아웃에서 빠졌습니다. `assets/signature-abyss.webp`(780×580 풀컬러)·`assets/strip-education.jpg`(EDUCATION에서 미사용)는 보존. 노출 제외했던 옛 낚시 게임 번들은 저장소에서 삭제(금지어 0건 유지).
- **검증** — `dev/verify_cinema.py` 로컬 PASS 213 / FAIL 0 · 대비 실측 `dev/check_contrast.py` 히어로·와이드 카드 전 항목 AA 이상(최저 6.08:1) · 라이브 검증·캡처는 아래 참조.

### 2026-12-24 v8.1 — 공식 메탈 엠블럼 로고 · 파비콘
- **로고 자산** — 사용자가 보낸 `JOGUN STUDIO` 공식 메탈 엠블럼(1254×1254 · 원형 링 중심 622.6, 605.5 · 바깥 반지름 ~577)을 `dev/make_logo.py` 로 잘라 저장:
  - `assets/jogun-logo-mark.png` (256×256 RGBA) — 원형 링 안쪽 엠블럼 전체(J + `JOGUN STUDIO` 워드마크)를 원형 마스크로 크롭. 상단 헤더·푸터용.
  - `assets/favicon-32.png` · `assets/favicon-64.png` — J 마크만 크게 확대하고 바깥 테두리는 원본 링 밴드를 원형으로 옮겨 그린 파비콘(투명 배경).
  - `assets/apple-touch-icon.png` (180×180 · 불투명 어두운 메탈 배경) — 사파리 홈 화면 추가용.
- **파비콘 교체** — 기존 파란 사각 `J` 데이터 SVG `<link rel="icon">` 삭제 → `./assets/favicon-32.png`(32×32) · `./assets/favicon-64.png`(64×64) · `apple-touch-icon`(180×180) 3줄로 교체.
- **상단 내비** — `JOGUN STUDIO` 워드마크 왼쪽에 원형 `assets/jogun-logo-mark.png` 마크(데스크톱 30px · 모바일 25px · `gap 11px`/`9px`, `1px` 링 + 미세 그림자로 밝은 프로스트 배경에서 또렷하게). 링크 접근성 이름은 워드마크 텍스트 그대로.
- **푸터** — `JOGUN STUDIO` 링크 왼쪽에도 같은 마크(데스크톱 22px · 모바일 20px).
- **검증** — `dev/verify_cinema.py` 로컬 PASS 213 / FAIL 0 유지 · 라이브 `dev/verify_logo_live.py` (콘솔 에러 0 · 깨진 이미지 0 · 가로 오버플로 0 · 로고/파비콘 200 OK) · 캡처 `shots/live-logo-desktop-hero.png` · `shots/live-logo-mobile-hero.png`.

## 구성 (위 → 아래)

1. **내비** (fixed, 화이트 프로스트) — `JOGUN STUDIO` · `EDUCATION · SALON APPS · GAMES · SELECT` · `▶ VOICE`
2. **히어로** — 풀블리드 ABYSS(`thumbs/abyss-v2.webp`) + JOGUN 프로필/브랜드 + `플레이하기 ↗`
3. **크레딧 스트립**
4. **01 EDUCATION** (`#education`) — JOGUN 인물 사진 단독 · 4과정 2×2 · PREP/FEE 바 · CTA 3개
5. **02 SALON APPS** (`#salon`) — 3열 필름 스틸
6. **03 GAMES** (`#games`) — 안내 바 + ABYSS 와이드 + 3열 스틸
7. **04 JOGUN SELECT** (`#select`) — 5 PICKS + 제휴 고지
8. **푸터** (`#contact`) — `@soowan_jg` · `협업·배너 문의` · © · 게임 이름 · 방문자 수 1줄

## 폴더

```
jogun-studio-gazu/
├─ index.html              배포용 (앱 스크립트 난독화) ← dev/build.py 산출물
├─ games.js                ★ 데이터: 연락처 · JOGUN_VOICE · JOGUN_EDU · JOGUN_SELECT · GAMES
├─ assets/
│   ├─ portrait-cutout.webp      JOGUN 흑백 프로필 컷아웃 (1320×1658) — 히어로·EDUCATION
│   ├─ strip-education.jpg       EDUCATION 세로 스틸 (240×300 · v8에서 EDUCATION 미사용, 보존)
│   ├─ signature-abyss.webp      ABYSS 풀컬러 크롭 (780×580 · 보존)
│   ├─ select-01.webp ~ select-05(webp|jpg)  JOGUN SELECT 상품 사진 (480×480 · 03번은 .jpg)
│   ├─ jogun-logo-mark.png       공식 메탈 엠블럼 원형 마크 (256×256 · 헤더·푸터)
│   ├─ favicon-32.png · favicon-64.png · apple-touch-icon.png  파비콘 · iOS 홈 화면 아이콘
│   ├─ og-jogun-studio.jpg       OG 공유 썸네일 (1200×630 · 라이트 히어로)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (3.6초)
│   └─ fonts/pretendard-{400,500,700,900}-latin.woff2 · jogun-serif-ko.woff2
├─ thumbs/*.webp            카드 키아트 (ABYSS = thumbs/abyss-v2.webp · 960×600)
├─ games/                   게임 번들 (ar-strike.html 보호 빌드 · fencing · sheep-fence …)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · obfuscate.js · obf.json · make_og.py · verify_cinema.py · check_contrast.py (저장소 미포함)
├─ shots/                   검증 스크린샷 (저장소 미포함)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열에 한 항목 추가/삭제 (`id, title, cat, tag, desc, thumb, url, source`). `cat: 'games'` 의 첫 항목이 GAMES 메인 와이드 스틸, 나머지가 3열 스틸. `cat: 'salon'` 은 SALON APPS 3열.
- **EDUCATION 문구·과정·CTA**: `games.js` 의 `JOGUN_EDU` (`eyebrow, title, tagline, lead, courses[], prep, cost, ctas[]`).
- **JOGUN SELECT 아이템·링크·사진**: `games.js` 의 `JOGUN_SELECT` (`items[]` — `id, tag, title, img, url`, 선택 `alt`, `disclaimer`).
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다.
- **로고·파비콘 다시 만들기**: `python3 dev/make_logo.py` (원본 메탈 엠블럼 → `assets/jogun-logo-mark.png` · `favicon-32/64.png` · `apple-touch-icon.png`).
- **OG 썸네일 다시 만들기**: `python3 dev/make_og.py` (라이트 시네마 히어로를 1200×630 으로 캡처해 `assets/og-jogun-studio.jpg` 갱신).
- **라이트 톤 색 바꾸기**: `src/index.src.html` 의 `:root` 토큰(`--bg · --bg-2 · --card · --ink · --soft · --muted · --hair · --hair-2 · --sea`). 히어로 프로스트는 `.hero-shade`, 와이드 카드 프로스트는 `.wide-still:after`.
- **디자인 수정 후 재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  python3 dev/verify_cinema.py --prefix local-            # 로컬 전수 검증 (대비 제외)
  python3 dev/check_contrast.py                           # 히어로·와이드 카드 WCAG 대비 실측
  python3 dev/verify_cinema.py https://misterjogun-stack.github.io/jogun-studio/ --prefix live- --shots-dir shots
  ```
  (예전 `verify.py`·`verify_updates.py`·`verify_hub.py`·`verify_v3.py`·`verify_abyss.py` 는 시네마 이전 레이아웃 기준의 기록용 스크립트입니다.)

## 수정 후 배포

```bash
cd /workspace/jogun-studio-gazu
python3 dev/build.py       # src/index.src.html → index.html 재빌드 (난독화)
git add -A && git commit -m "…"
git push origin main       # GitHub Pages(misterjogun-stack.github.io/jogun-studio) 자동 배포 (1~2분)
```

- 주의: `games/ar-strike.html` 은 도메인 잠금(`misterjogun-stack.github.io`)이 걸려 있어 미리보기 도메인에서는 실행되지 않습니다. 라이브(`misterjogun-stack.github.io/jogun-studio/`)에서 정상 동작합니다.

## 자산 생성 기록 (재현용)

- **한글 세리프 서브셋 `assets/fonts/jogun-serif-ko.woff2`** — `NotoSerifCJKkr-Regular.ttf` 에서 시네마 세리프 문구에 쓰이는 글자만 `pyftsubset --text=… --flavor=woff2` 로 추출(약 14KB). 세리프 문구를 바꾸면 빠진 글자는 시스템 명조로 대체됩니다.
- **라틴 400 `assets/fonts/pretendard-400-latin.woff2`** — `Pretendard-400.ttf` → `pyftsubset --unicodes="U+0020-007E,U+00A0-00FF" --flavor=woff2` (약 23KB). 500/700/900 은 기존 서브셋 유지.
- **공식 메탈 엠블럼 로고 (v8.1)** — `dev/make_logo.py`: 히어로 ABYSS 아트와 같은 2026-12-24 사용자 제공 메탈 엠블럼(1254×1254)에서 원형 링 안쪽을 원형 마스크(LANCZOS · `feather 0.6px`)로 크롭 → `jogun-logo-mark.png`(256) · `apple-touch-icon.png`(180, 3% 여백 불투명). 파비콘 2종은 J 마크 중심(627, 510 · 반지름 350)을 확대하고 링 밴드(r 530~576)를 극좌표로 다시 그려 512 마스터 후 64·32 로 축소.
- **OG 썸네일 (v8 라이트)** — `dev/make_og.py`: 1200×630 뷰포트에서 히어로 높이를 630px 로 고정하고 크레딧 스트립·SCROLL 큐를 숨긴 뒤 JPEG q86 캡처.
- **ABYSS 키아트** — `thumbs/abyss-v2.webp`(960×600) · `assets/signature-abyss.webp`(780×580). 2026-12-24 사용자 제공 정사각 로고 아트(1254×1254)에서 만든 풀컬러 키아트 그대로 사용.
- **EDUCATION 인물** — `assets/portrait-cutout.webp` (1320×1658 · 투명 RGBA 흑백 컷아웃). v8에서 EDUCATION은 이 사진 단독(부드러운 흰/스카이 헤일로 `.edu-cut:before`, `drop-shadow` 옅게)으로 구성.
- **JOGUN SELECT 상품 사진** — 각 알리 제휴 상품 대표 이미지 → 480×480 정사각 WebP(q86) / 03번 `select-03.jpg`(뿌리직펌 · 옆머리 프레스 집게).
- **보이스** — ElevenLabs `조군TV` · `JOGUN`(IVC) · Eleven Multilingual v2 → 앞뒤 무음 정리 + 15ms 페이드 → `assets/jogun-voice-intro.mp3` (3.600초, 58,557B).
