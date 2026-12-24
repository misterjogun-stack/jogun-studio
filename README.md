# JOGUN STUDIO — FULLSCREEN CINEMA (2026-12-24 라이브 반영)

`https://misterjogun-stack.github.io/jogun-studio/` 의 전면 리디자인(v7)입니다.
2026-12-24 사용자가 시안 6종 중 **🎬 4번 · 풀스크린 시네마 (PlayStation·A24식 · 화면 꽉 채우는 ABYSS 바다)** 를 최종 확정해 라이브 `main`에 반영했습니다.

### 2026-12-24 v7 — FULLSCREEN CINEMA
- **무드** — 딥 네이비 블랙(`#0B0F17` / `#0D131D`) · 아이보리 잉크(`#F5F3EE`) · 1px 헤어라인 · `Noto Serif KR` 세리프 디스플레이(한글 서브셋 `jogun-serif-ko.woff2` 14KB) · `Pretendard` 라틴 디스플레이(400/500/700/900). 흑백 필터 없이 ABYSS 풀컬러 키아트가 화면을 꽉 채웁니다.
- **상단 내비 (fixed 유리)** — `JOGUN STUDIO` 워드마크 · `EDUCATION · SALON APPS · GAMES · SELECT` 앵커 · `▶ VOICE`(`assets/jogun-voice-intro.mp3` 실제 재생/정지). 좁은 화면(≤820)에선 워드마크 + `▶ VOICE`만.
- **히어로 (풀블리드 ABYSS)** — `thumbs/abyss-v2.webp`(960×600 풀컬러, `filter:none`) 풀블리드 + 시네마 프레임/그레인/그라디언트 → 왼쪽 아래에 **JOGUN 흑백 프로필**(`assets/portrait-cutout.webp`, 원형) · `아이롱펌 강사 · 살롱 원장 · 메이커` · 브랜드 한 줄 소개 → `NOW PLAYING — BROWSER · FREE` · `ABYSS — 3D DEEP SEA JIGGING` · `플레이하기 ↗`(→ `https://abyss-jigging.vercel.app/`) · 세로 `SCROLL` 큐.
- **크레딧 스트립** — `JOGUN STUDIO — ARCHIVE 2026` · `아이롱펌 강사 · 살롱 원장 · 메이커` · `EDUCATION · SALON APPS · GAMES · SELECT`.
- **01 EDUCATION** — `EDUCATION — IRON PERM ARCHIVE` 키커 + 세리프 `정석을 이해하고, 경험으로 뒤집는다.` + 리드 + 시각(흑백 `assets/strip-education.jpg` + `portrait-cutout.webp`, 고스트 `01`) → **4과정 2×2**(`BASIC 베이직 교육` · `MASTER 마스터클래스 (3회)` · `PRIVATE 1:1 개인레슨 (1~2회)` · `REVIEW 재교육 과정 (1회)`) → `PREP` 준비물 / `FEE` 비용 바 → CTA 3개(`클래스 신청하기` → `https://ironperm.netlify.app/` · `@soowan_jg 로 문의` → 인스타 `@soowan_jg` · `교육 안내 보기` → `https://www.instagram.com/p/DbVBSSnEqqv/`).
- **02 SALON APPS** — `1인 미용실의 세 가지 도구.` · 3열 필름 스틸 `Mix lab`(A·01) · `ZeroBalance`(A·02) · `ZEROCOUNT`(A·03).
- **03 GAMES** — `깊은 바다, 카메라, 타이밍, 그리고 목장 위에서.` · 상단 안내 바 `📱 모든 게임은 브라우저 '공유 → 홈 화면에 추가' 후 전체화면으로 즐겨 주세요` · **`ABYSS` 메인 와이드 스틸(G·01, 풀컬러 `thumbs/abyss-v2.webp`, 새 창 `https://abyss-jigging.vercel.app/`)** + 아래 3열 스틸 `AR STRIKE`(G·02, `./games/ar-strike.html` · 보호 빌드) · `펜싱`(G·03, `./games/fencing.html`) · `양몰이 울타리`(G·04, `./games/sheep-fence/`).
- **04 JOGUN SELECT** — `직접 써보고 추천하는 아이템` · 5 PICKS 5열(≤1080 3열 · ≤760 2열) · 알리 제휴 링크 5종 그대로(`rel="noopener noreferrer sponsored"`, 새 창, `data-track` `select_content`), **03번 `뿌리직펌 · 옆머리 프레스 집게` = `https://s.click.aliexpress.com/e/_c3T0sWD4` · `assets/select-03.jpg`** · 하단 제휴 고지 문구.
- **푸터** — `JOGUN STUDIO` · 무료 문구 · `@soowan_jg` / `협업·배너 문의`(인스타 DM 링크 · `select_content` `collab`, 공개 이메일 0건) · `© 2026 JOGUN STUDIO` · 게임 이름 나열 · **조용한 방문자 수 1줄**(`누적 N명 방문` · Tallywire `jogun-studio-misterjogun/home` · 푸터 하단 우측 9px 저채도 — 공개 숨김은 아직 확정 전이라 보존, 세션당 1회만 `hit`, 로컬은 `get`만).
- **추적·보호** — `Google Analytics` `GTM-P8JQVBX9` 유지, `[data-track]` 클릭 시 `select_content` 이벤트(히어로 `hero-abyss` · 살롱 앱 · 게임 `abyss`/`ar-strike`/… · 교육 CTA 3개 · SELECT `select-*` · 푸터 `footer-collab`). 앱 스크립트 난독화(`dev/build.py`)와 `games/ar-strike.html` 도메인 잠금(`misterjogun-stack.github.io`)은 그대로.
- **OG 공유 썸네일** — `assets/og-jogun-studio.jpg`(1200×630)를 새 시네마 히어로 기준으로 다시 캡처(`dev/make_og.py`). `og:`/`twitter:` 메타 태그 유지.
- **정리** — 예전 SIGNATURE COLLECTION 배너·4단 인포 스트립·필터/검색 탭·블랙 3단 스트립은 시네마 레이아웃에서 빠졌습니다. `assets/signature-abyss.webp`(780×580 풀컬러)는 보존. 노출 제외했던 옛 낚시 게임 번들은 저장소에서 삭제(금지어 0건 유지).
- **검증** — `dev/verify_cinema.py` 로컬 PASS 189 / FAIL 0, 라이브 검증·캡처는 아래 참조.

## 구성 (위 → 아래)

1. **내비** (fixed, 유리) — `JOGUN STUDIO` · `EDUCATION · SALON APPS · GAMES · SELECT` · `▶ VOICE`
2. **히어로** — 풀블리드 ABYSS(`thumbs/abyss-v2.webp`) + JOGUN 프로필/브랜드 + `플레이하기 ↗`
3. **크레딧 스트립**
4. **01 EDUCATION** (`#education`) — 4과정 2×2 · PREP/FEE 바 · CTA 3개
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
│   ├─ strip-education.jpg       EDUCATION 세로 스틸 (240×300 · iOS 캐시 안전 JPEG)
│   ├─ signature-abyss.webp      ABYSS 풀컬러 크롭 (780×580 · 보존)
│   ├─ select-01.webp ~ select-05(webp|jpg)  JOGUN SELECT 상품 사진 (480×480 · 03번은 .jpg)
│   ├─ og-jogun-studio.jpg       OG 공유 썸네일 (1200×630)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (3.6초)
│   └─ fonts/pretendard-{400,500,700,900}-latin.woff2 · jogun-serif-ko.woff2
├─ thumbs/*.webp            카드 키아트 (ABYSS = thumbs/abyss-v2.webp · 960×600)
├─ games/                   게임 번들 (ar-strike.html 보호 빌드 · fencing · sheep-fence …)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · obfuscate.js · obf.json · make_og.py · verify_cinema.py (저장소 미포함)
├─ shots/                   검증 스크린샷 (저장소 미포함)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열에 한 항목 추가/삭제 (`id, title, cat, tag, desc, thumb, url, source`). `cat: 'games'` 의 첫 항목이 GAMES 메인 와이드 스틸, 나머지가 3열 스틸. `cat: 'salon'` 은 SALON APPS 3열.
- **EDUCATION 문구·과정·CTA**: `games.js` 의 `JOGUN_EDU` (`eyebrow, title, tagline, lead, courses[], prep, cost, ctas[]`).
- **JOGUN SELECT 아이템·링크·사진**: `games.js` 의 `JOGUN_SELECT` (`items[]` — `id, tag, title, img, url`, 선택 `alt`, `disclaimer`).
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다.
- **OG 썸네일 다시 만들기**: `python3 dev/make_og.py` (시네마 히어로를 1200×630 으로 캡처해 `assets/og-jogun-studio.jpg` 갱신).
- **디자인 수정 후 재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  python3 dev/verify_cinema.py --prefix local-            # 로컬 전수 검증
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
- **OG 썸네일 (v7)** — `dev/make_og.py`: 1200×630 뷰포트에서 히어로 높이를 630px 로 고정하고 크레딧 스트립·SCROLL 큐를 숨긴 뒤 JPEG q86 캡처.
- **ABYSS 키아트** — `thumbs/abyss-v2.webp`(960×600) · `assets/signature-abyss.webp`(780×580). 2026-12-24 사용자 제공 정사각 로고 아트(1254×1254)에서 만든 풀컬러 키아트 그대로 사용.
- **EDUCATION 스틸** — `assets/strip-education.jpg` (240×300 · iOS Safari 캐시 이슈 회피용 JPEG 유지).
- **JOGUN SELECT 상품 사진** — 각 알리 제휴 상품 대표 이미지 → 480×480 정사각 WebP(q86) / 03번 `select-03.jpg`(뿌리직펌 · 옆머리 프레스 집게).
- **보이스** — ElevenLabs `조군TV` · `JOGUN`(IVC) · Eleven Multilingual v2 → 앞뒤 무음 정리 + 15ms 페이드 → `assets/jogun-voice-intro.mp3` (3.600초, 58,557B).
