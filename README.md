# JOGUN STUDIO — GAZU Editorial Renewal (2026-12-23 라이브 반영)

`https://misterjogun-stack.github.io/jogun-studio/` 의 전면 리디자인(GAZU 패션 에디토리얼 레퍼런스)입니다.
2026-12-23 사용자 승인 후 라이브 `main`에 반영했습니다.

### 2026-12-23 추가 반영(사용자 요청)
- **카드 7장 기본 컬러** — `BEST OF JOGUN` 썸네일의 모노크롬 필터 제거(호버 시 은은한 확대만 유지). 히어로·블랙 3단 스트립·쿨 그레이 배너는 흑백 무드 그대로.
- **모바일 히어로 컷아웃 하단 flush** — ≤860px 에서 컷아웃(`IMG_5994`) 하단이 검은 3단 스트립 상단에 빈 틈 없이 맞닿음. 히어로 바(CTA)는 사진 위 오버레이(파란 `PLAY NOW` 버튼 + 흰 `EXPLORE ALL` 칩), `STUDIO / COLLECTION / 2026` 메타는 우상단으로 이동.
- **매장·블로그 흔적 제거** — `수완손으로완성하다` · `blog.naver.com/word008sky` · `광주 수완` 문구/링크 삭제. 푸터는 `@soowan_jg` · `litt.ly/jogun` · `© 2026 JOGUN STUDIO` 만.
- **타이포 위계 + 포인트 컬러** — 게임 = 일렉트릭 블루 `#2563EB`(태그 필 `#EFF6FF`·배지·탭 언더라인·스트립 라인), 살롱 앱 = 테라코타 `#C2410C`(태그 필 `#FFF7ED`), `FEATURED` = 앰버 `#D97706`, 방문자 LIVE 도트 = 그린 `#16A34A`, `▶ VOICE` 재생 중 = 블루 파형.
  카드 제목 18px/800/`-0.02em` `#0B0B0B`, 설명 13.5px/400/`#4B5563`/자간 `0`, 스트립 타이틀 16~18px/800/`#FFFFFF`, 스트립 설명 `#C8C8C4`/자간 `0`, 섹션 카운트는 블루 필.

## 구성 (위 → 아래)

1. **공지 바** (`#0B0B0B`) — `FREE TO PLAY · WEB & AR GAMES + SALON TOOLS` / `• 누적 N명 방문`(Tallywire) · `GITHUB` · `LITT.LY`
2. **메인 헤더** (sticky, `#ECEBE7`) — `ALL` / `GAMES` / `SALON APPS` · 가운데 `JOGUN` 워드마크 · 오른쪽 `▶ VOICE` / `SEARCH` / `INFO`
3. **히어로** — 초대형 `JOGUN` 타이포 앞에 `IMG_5994` 흑백 포트레이트 컷아웃(`assets/portrait-cutout.webp`, rembg `u2net_human_seg` + 엣지 정리 + 톤 보정) · `PLAY & TOOLS / THAT MOVE / WITH YOU.` · `PLAY NOW`(블루) / `EXPLORE ALL` · `STUDIO / COLLECTION / 2026` (데스크톱 우하단, 모바일 우상단)
4. **블랙 3단 카테고리 스트립** — `GAMES`(블루) · `SALON APPS`(테라코타) · `FEATURED`(앰버) — 컬러 대시 + 컬러 EXPLORE 라인
5. **쿨 그레이 스플릿 배너** (`#D2D3D0`) — `SIGNATURE COLLECTION` / 초대형 `JOGUN STUDIO` / `VIEW PROJECTS` · 오른쪽 모노크롬 시그니처 비주얼(바다 손맛 `04-mid` 크롭 → `assets/signature-sonmat.webp`)
6. **4단 아이콘 인포 스트립** (`#F1F0EC`) — `FREE ACCESS` · `MOBILE READY` · `SALON TESTED` · `PROTECTED CODE`
7. **BEST OF JOGUN** (`#F8F7F4`) — 4열 카드 7장(게임 4 + 살롱 앱 3) · 기본 컬러 썸네일 · 카테고리 컬러 태그 필/배지 · 헤더 필터 연동 · 실시간 검색 · 빈 결과 상태 · 호버 시 은은한 확대
8. **블랙 푸터** — `JOGUN STUDIO` 워드마크 · `@soowan_jg` / `litt.ly/jogun` · `© 2026 JOGUN STUDIO` · 게임 이름 나열
   (공개 이메일·mailto는 넣지 않았습니다 — 기존 메일 공개 여부 미결)

## 폴더

```
jogun-studio-gazu/
├─ index.html              배포용 (앱 스크립트 난독화) ← dev/build.py 산출물
├─ games.js                ★ 데이터: 필터(JOGUN_CATS) · 카드(GAMES) · 스트립(JOGUN_STRIP) · 연락처 · JOGUN_VOICE
├─ assets/
│   ├─ portrait-cutout.webp      히어로 컷아웃 (1320×1658, 투명 PNG 톤보정 → webp)
│   ├─ signature-sonmat.webp     배너 모노크롬 비주얼 (780×580)
│   ├─ strip-games / strip-salon / strip-featured.webp  스트립 4:5 썸네일 (240×300)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (ElevenLabs JOGUN 복제 보이스 · 3.6초 · 58,557B)
│   └─ fonts/pretendard-{500,700,900}-latin.woff2  라틴 디스플레이 폰트 서브셋 (~23KB×3)
├─ thumbs/*.webp            기존 카드 썸네일 (기존 그대로)
├─ games/                   기존 게임 번들 (기존 그대로 · AR STRIKE 보호 빌드 포함)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · obfuscate.js · obf.json · verify.py · assets-src/(컷아웃 원본) · asset_gen 기록
├─ shots/                   검증 스크린샷 (로컬 · live/ = ship.page 배포본)
├─ deploy.json              ship.page 배포 응답 (URL · 만료 · claim)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열에 한 항목 추가/삭제 (필드 `id, title, cat, tag, desc, thumb, url, source`). `cat` 은 `games` 또는 `salon`. 새 분류는 `JOGUN_CATS` 에 한 줄.
- **스트립 문구·링크**: `JOGUN_STRIP` (`action: 'filter' | 'card'`).
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다. `JOGUN_VOICE.text` 는 참고용 멘트. 파일이 없어도 페이지는 깨지지 않고 버튼이 조용히 '준비 중' 상태가 됩니다.
- **디자인 수정 후 재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify.py             # 기본 87항목 (로컬)
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify_updates.py     # 2026-12-23 추가분 (카드 컬러·모바일 flush·포인트 컬러·금지어)
  LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu python3 dev/verify.py <라이브URL> --shots-dir shots/live
  ```

## 수정 후 배포 (라이브 반영됨 · 2026-12-23)

```bash
cd /workspace/jogun-studio-gazu
python3 dev/build.py       # src/index.src.html → index.html 재빌드 (난독화)
git add -A && git commit -m "…"
git push origin main       # GitHub Pages(misterjogun-stack.github.io/jogun-studio) 자동 배포 (1~2분)
```

- `3efb984` GAZU 리뉴얼 + ▶ VOICE → 라이브 반영.
- 이후 추가분(카드 컬러 · 모바일 히어로 flush · 매장/블로그 문구 제거 · 타이포 위계 + 포인트 컬러)은 다음 커밋으로 라이브 반영.
- 주의: `games/ar-strike.html` 은 도메인 잠금(`misterjogun-stack.github.io`)이 걸려 있어 `ship.page` 미리보기에서는 실행되지 않습니다. 라이브(`misterjogun-stack.github.io/jogun-studio/`)에서 정상 동작합니다.

## 자산 생성 기록 (재현용)

- 컷아웃: `rembg` `u2net_human_seg` → 13px 원형 erode → alpha^1.8 → GaussianBlur 1.2 → 톤 `rgb^0.78 × 1.02` → webp(q90). 원본: `attachments/2026-12-20/IMG_5994-2298be564ebc4ef3b578700601e945ea.jpg`, `dev/assets-src/portrait-cutout.png`.
- 배너 비주얼: `jogun-games/shots/_sonmat/04-mid.png` 크롭 `(0,355)-(780,935)` → 그레이스케일 + contrast 1.06 + brightness 1.02 → webp(q88).
- 스트립 썸네일: `thumbs/fencing.webp`(중앙), `thumbs/mixlab.webp`(오른쪽 패널), `thumbs/ar-strike.webp`(중앙) → 4:5 그레이스케일 240×300 webp(q86).
- 보이스: ElevenLabs `조군TV` · `JOGUN`(IVC) · Eleven Multilingual v2 · sp1.06 / s45 / sb77 / se24 →
  `downloads/ElevenLabs_2026-12-23T03_21_29_JOGUN_ivc_sp106_s45_sb77_se24_m2.mp3` (3.892초) →
  앞 0.10초·뒤 0.19초 무음 정리 + 15ms 페이드 → `assets/jogun-voice-intro.mp3` (3.600초, 58,557B).
- 폰트: Pretendard 500/700/900 → `pyftsubset --unicodes="U+0020-007E,U+00A0-00FF" --flavor=woff2` 라틴 서브셋.
