# JOGUN STUDIO — v9.1 · 투톤 게이트웨이 (2026-12-24)

`https://misterjogun-stack.github.io/jogun-studio/` — 아이롱펌 강사 `JOGUN` 의 무료 웹·AR 게임, 아이롱펌 교육, 살롱 앱, 추천템을 한 곳에 모은 홈페이지입니다.

2026-12-24 사용자가 새 디자인 시안 중 **🔀 1번 · 투톤 게이트웨이**(`IMG_6241` Apple 스튜디오 무드)를 최종 확정해, v8.1 라이트 시네마를 이 디자인으로 전면 교체한 **v9** 입니다.

## 무드

- 순백 `#FFFFFF` + 스튜디오 라이트 그레이 `#F5F5F7` · 블랙 `#111111` / 쿨 그레이 `#8E939B`·`#6E737B`
- Pretendard 한글 서브셋(400/500/600/700/800) **투톤 대형 산세리프** 타이틀
- 화이트 알약(pill) 버튼 `↗` · 18~28px 라운드 · 넉넉한 여백 · 미세 그림자

## 화면 구성 — 해시 라우터(JS SPA) 4개 뷰

| 해시 | 화면 | 내용 |
|---|---|---|
| `#home` (기본, 해시 없음) | 게이트웨이 | 히어로(투톤 타이틀 **"낮엔 머리 자르고, / 밤엔 게임 만듭니다."** + 화이트 알약 2개 + 메탈 엠블럼) → `01 GAMES` → `02 BEAUTY & SALON` → `03 JOGUN SELECT` 지그재그 3행 |
| `#games` | 게임만 100% | 안내 바 `📱 모든 게임은 브라우저 '공유 → 홈 화면에 추가' 후 전체화면으로 즐겨 주세요` → **ABYSS 메인**(피처) → `OVERCAST`(3D 배스 낚시) · `AR STRIKE` · `펜싱` · `양몰이 울타리` **2×2 카드**(데스크톱) / 1열(모바일) → `홈으로` |
| `#beauty` | 미용·교육·살롱 앱만 100% | `01 EDUCATION`(JOGUN 인물 사진 단독(가운데 정렬) · 4과정 2×2 · PREP/FEE · CTA 3개) → `02 SALON APPS`(Mix lab · ZeroBalance · ZEROCOUNT) → `홈으로` |
| `#select` | 추천템만 | `JOGUN SELECT` 5 PICKS(5열 → ≤1024 3열 → ≤760 2열) + 제휴 고지 + `홈으로` |

- 상단 내비(고정): 라운드스퀘어 메탈 로고 + `JOGUN STUDIO` → `#home` · `GAMES` → `#games` · `BEAUTY & SALON` → `#beauty` · `SELECT` → `#select` · `▶ VOICE`(실제 `assets/jogun-voice-intro.mp3` 재생/정지, 재생 중 `❚❚`).
- **해시 라우터**: 링크 클릭 → `location.hash` 전환, `hashchange` 로 뷰 표시/숨김. **뒤로가기 · 앞으로가기 · 새로고침 · 해시 직행** 모두 그대로 동작. 알 수 없는 해시는 홈으로. 뷰가 바뀌면 맨 위로 스크롤하고 `document.title` 갱신, GA4 `page_view` 이벤트를 보냅니다.
- **푸터(공통 1줄)**: `© 2026 JOGUN STUDIO` · 인스타 아이콘 · `@soowan_jg` · `@jogun.studio` · `협업·배너 문의` · 조용한 방문자 수(`누적 N명 방문`, Tallywire `jogun-studio-misterjogun/home` · 세션당 1회 `hit`, 로컬은 `get` 만 · 장애 시 숨김).
- **역할 표기**: `아이롱펌 강사` 단독 (`살롱 원장`·`메이커` 0건).
- **금지어 0건**: `수완손으로완성하다`, `word008sky`, `광주 수완`, `수완`, `litt.ly`, `바다 손맛`, `sonmat`, `mailto:`, `살롱 원장`, `메이커`.
- **추적**: `Google Analytics` `GTM-P8JQVBX9` — `[data-track]` 클릭 시 `select_content`(히어로·행 버튼 `view-*` · 게임 `abyss`/`ar-strike`/… · 살롱 앱 · 교육 CTA 3개 · SELECT `select-*` · 푸터 `footer-collab`), 뷰 전환 시 `page_view`.
- **보호**: 앱 스크립트 난독화(`dev/build.py` · javascript-obfuscator) · `games/ar-strike.html` 도메인 잠금(`misterjogun-stack.github.io`) 유지.
- **파비콘**: `assets/favicon-32.png` · `favicon-64.png` · `apple-touch-icon.png`(180).
- **OG 공유 썸네일**: `assets/og-jogun-studio.jpg`(1200×630) — v9 게이트웨이 히어로 기준 재캡처(`dev/make_og.py`).

## 폴더

```
jogun-studio-gazu/
├─ index.html              배포용 (앱 스크립트 난독화) ← dev/build.py 산출물
├─ games.js                ★ 데이터: JOGUN_CONTACT · JOGUN_VOICE · JOGUN_EDU · JOGUN_SELECT · GAMES
├─ assets/
│   ├─ jogun-logo-v2.png         공식 메탈 로고 배지 (JOGUN 실버 + STUDIO 네온 라임 · 512×512 라운드스퀘어 · 내비·히어로)
│   ├─ portrait-cutout.webp      JOGUN 흑백 프로필 컷아웃 (1320×1658) — 02 BEAUTY & SALON · EDUCATION
│   ├─ select-01.webp ~ select-05(webp|jpg)  JOGUN SELECT 상품 사진 (480×480 · 03번은 .jpg)
│   ├─ favicon-32.png · favicon-64.png · apple-touch-icon.png  (v9.1 텍스트 블록 타이트 크롭 · 링크에 `?v=2`)
│   ├─ og-jogun-studio.jpg       OG 공유 썸네일 (1200×630 · v9 게이트웨이 히어로)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (3.6초)
│   └─ fonts/pretendard-{400,500,600,700,800}-ko.woff2  Pretendard 한글 서브셋(글자 ~470자 · 각 ~50KB)
├─ thumbs/*.webp            카드 키아트 (ABYSS = thumbs/abyss-v2.webp · OVERCAST = thumbs/overcast.webp · 960×600)
├─ games/                   게임 번들 (ar-strike.html 보호 빌드 · fencing · sheep-fence …)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · build_fonts.py · obfuscate.js · obf.json · make_og.py · verify_v9.py (저장소 미포함)
├─ shots/                   검증 스크린샷 (저장소 미포함)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열에 한 항목 추가/삭제 (`id, title, cat, tag, desc, thumb, url, source`). `cat: 'games'` 의 첫 항목이 `#games` 메인 피처(ABYSS), 나머지가 2×2 카드(`.cards4`, 모바일 1열). `cat: 'salon'` 은 `#beauty` 의 02 SALON APPS 3열.
- **EDUCATION 문구·과정·CTA**: `games.js` 의 `JOGUN_EDU` (`eyebrow, title, tagline, lead, courses[], prep, cost, ctas[]`).
- **JOGUN SELECT 아이템·링크·사진**: `games.js` 의 `JOGUN_SELECT` (`items[]` — `id, tag, title, img, url`, 선택 `alt`, `disclaimer`).
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다.
- **링크 공유**: 게임용 `https://misterjogun-stack.github.io/jogun-studio/#games` · 미용·교육용 `https://misterjogun-stack.github.io/jogun-studio/#beauty` · 홈은 주소 그대로.
- **디자인 색 바꾸기**: `src/index.src.html` 의 `:root` 토큰(`--white · --panel · --ink · --gray-h · --gray · --gray-l · --line · --sea`).
- **한글 서브셋 폰트 다시 만들기**: 새 한글 문구를 추가했는데 Pretendard 로 보이게 하려면 `python3 dev/build_fonts.py` (원본 Pretendard TTF → `assets/fonts/pretendard-*-ko.woff2`). 다시 안 만들어도 빠진 글자는 시스템 폰트로 자연스럽게 대체됩니다.
- **OG 썸네일 다시 만들기**: `python3 dev/make_og.py`.
- **재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  python3 dev/verify_v9.py          # 로컬 검증 (4개 뷰 · 라우터 · VOICE · 폰트 · 금지어)
  python3 dev/verify_v9.py --live   # 라이브 검증 + 캡처 (shots/live-v9-*.png)
  ```

## 수정 후 배포

```bash
cd /workspace/jogun-studio-gazu
python3 dev/build.py       # src/index.src.html → index.html 재빌드 (난독화)
git add -A && git commit -m "…"
git push origin main       # GitHub Pages(misterjogun-stack.github.io/jogun-studio) 자동 배포 (1~2분)
```

- 주의: `games/ar-strike.html` 은 도메인 잠금(`misterjogun-stack.github.io`)이 걸려 있어 미리보기 도메인에서는 실행되지 않습니다. 라이브에서 정상 동작합니다.

## 이전 버전 기록 (요약)

- **v9.4** — `OVERCAST`(흐린 날 저수지 3D 배스 낚시 · `https://overcast-bass.vercel.app/`)를 ABYSS 바로 뒤 2번 카드로 추가(게임 5종). 피처 아래 카드를 3열 → **2×2 그리드**(`.cards4`)로 바꿔 고아 카드 제거, 홈·`#games` 문구 `총 5종`·OG/메타 갱신, Pretendard 서브셋에 새 글자 반영.
- **v9.1** — 새 메탈 로고(`IMG_6254` · JOGUN 실버 + STUDIO 네온 라임)로 히어로·헤더 배지(`jogun-logo-v2.png`), 파비콘 3종(`?v=2`), OG 썸네일 교체. 그 외 v9 구성 그대로.
- **v8.1** — 공식 메탈 엠블럼 로고(`jogun-logo-mark.png`)·파비콘 3종 적용.
- **v8 LIGHT CINEMA** — v7 풀스크린 시네마(어두운 톤)를 오프화이트 `#F6F8FB` 라이트 톤으로 전환, 역할 표기 `아이롱펌 강사` 통일, EDUCATION 인물 사진 단독.
- **v7 FULLSCREEN CINEMA** — ABYSS 풀블리드 히어로 · EDUCATION 2×2 · SALON APPS 3 · GAMES 4(ABYSS 메인) · SELECT 5종 · 푸터 방문자 수.
- **v3~v4** — EDUCATION·SALON APPS·GAMES·SELECT 4축 허브, 리틀리 링크 제거, GA `GTM-P8JQVBX9`·Tallywire 방문자 수 연결.
