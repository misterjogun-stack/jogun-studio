# JOGUN STUDIO — v10.5 · 딥 차콜 × 형광 라임 · 홈 화면 추가 경고 배너 · KR/EN/JP/ZH · 헤더 방문자 뱃지 (2026-12-30)

`https://misterjogun-stack.github.io/jogun-studio/` — 아이롱펌 강사 `JOGUN` 의 무료 웹 낚시 게임 3종, 아이롱펌 교육, 살롱 앱, 추천템을 한 곳에 모은 홈페이지입니다.

- **v10.5 (중국어 간체 中文 추가)** — 사용자 요청으로 **중국어 간체(`zh`)** 언어 전환을 추가했습니다. ① **스위처** — 홈 히어로 패널 상단 · `#games` · `#beauty` · `#select` 상단 중앙 4곳 모두 `KR | EN | JP | ZH`(기존과 같은 2글자 대문자 알약 스타일 · `data-lang="zh"` · `aria-label` `data-i18n="lang.zh"` = `简体中文`)로 바꿨고, 390px·360px 에서도 한 줄(버튼 폭 52px/48px · 탭 높이 36px · 넘침 0). ② **번역** — `i18n.js` 에 `zh` 덩어리 추가(평면 키 80개 + `edu`(과정 4 · CTA 3 · 준비물/비용) · `gameDesc` 3 · `salonDesc` 3 · `selectTitle` 5) — 화면에 보이는 모든 문구(네비 · 히어로 · 경고 배너 · 장르 알약 · 게임 카드 · 교육 · 살롱 앱 · SELECT · 푸터 · `aria-label`/`alt`/`title` · `document.title`). KR/EN/JP 문구는 글자 하나 바꾸지 않았습니다(ko/en/ja 에 `lang.zh` 키만 추가, 홈 행 CTA 3개 `aria-label` 에 `data-i18n-aria` 연결). ③ **감지·저장** — `?lang=zh` · `localStorage.jogun_lang='zh'` · 브라우저 `zh*` 자동 감지(조기 판별 스크립트 + 앱 스크립트 둘 다), 새로고침 없이 즉시 전환 · `html lang="zh"` · 방문자 수 `zh-CN` 로케일. ④ **폰트** — 추가 웹폰트 요청 없이 시스템 중국어 폰트 스택(`PingFang SC` · `Hiragino Sans GB` · `Noto Sans SC` · `Microsoft YaHei` · `WenQuanYi Zen Hei` …) + `word-break:normal`·`letter-spacing:0`. Noto Sans JP 는 `ja` 일 때만 그대로. ⑤ **캐시** — `i18n.js?v=1050`. ⑥ 그대로 — 딥 차콜 × 형광 라임 디자인 · Tallywire 방문자 뱃지 · 게임 3종 링크(Cloudflare) · 경고 배너 · `noindex`/난독화 · GA4. ⑦ 검증 — `verify_v9.py` **232/232** · `verify_v98_i18n.py` **1341/1341**(4개 언어 × 4개 뷰 × 1440/390/360 · zh 한글 잔여 0) · `verify_v99_video.py` **155/155** · `verify_v95_contrast.py` AA 실패 0 (ko/en/ja/zh 각 135 타깃 · 최소 4.68:1).
- **v10.4 (홈 화면에 추가 경고 배너)** — 사용자 요청 "그리고 홈페이지에 홈화면 추가해서 안하면 잡은 도감 날아갈수 있다고 딱 선명하게 해줘 눈에 잘뛰게"로, 홈 화면에 추가하지 않으면 잡은 도감·기록이 날아갈 수 있다는 경고를 **다크 앰버 카드(.hswarn)**로 크게 넣었습니다. ① **배치** — 홈(`/`)은 **히어로 패널 상단, `KR|EN|JP` 스위처 바로 아래(`#warn-home`)** — 스크롤 없이 첫 화면(390×844 에서 y 152~317, 1440×900 에서 180~304)에 바로 보이고, `#games` 는 **뷰 맨 위, 언어 스위처 아래·제목(`sub-head`) 바로 위(`#warn-games`)** — 옛 `.tip` 안내 바를 교체. ② **디자인** — 다크 앰버 그라데이션 카드(`#261E0A→#1C1607`) + **`#FFD43B` 2px 테두리·7px(모바일 6px) 왼쪽 액센트 바** + 앰버 글로우, 앰버 ⚠ 아이콘 배지(36px/모바일 30px) · **굵은 제목 `#FFD43B` 17px/800(모바일 15px)** · 본문 `#F5F7F8` 14px/600(모바일 12px)에 핵심 **`잡은 도감·기록이 날아갈 수 있어요!` 는 형광 라임 `#C8FF2E` 800**, `[홈 화면에 추가]` 는 앰버 800 · 아래에 **항상 보이는 1줄 팁** — `iPhone ⋯/공유 → 홈 화면에 추가` · `Android ⋮ → 홈 화면에 추가 / 앱 설치`(OS 알약 `#FFE08A`). 핵심 경고 문구는 접히지 않고 항상 바로 보입니다. ③ **KR/EN/JP 3개 국어** — `i18n.js` 에 `warn.aria` · `warn.title` · `warn.body` · `warn.tipIos` · `warn.tipAnd` 5키 추가(옛 `games.tip*` 2키 교체) · `i18n.js?v=1040`. KR `홈 화면에 추가해서 플레이하세요` / EN `Add to Home Screen to save your catch log` / JP `ホーム画面に追加してプレイしてください`. ④ **Pretendard 서브셋 재생성**(`dev/build_fonts.py` — 503→593자, 새 글자 `카톡·크롬`·`⋯` 포함 · `?v=1040` 캐시 무력화). ⑤ 그대로 — 홈 01 GAMES 2×2 타일·장르 알약·라임 CTA · `#games` 피처 3종(Cloudflare 링크 · 미리보기 영상) · 살롱 앱(`#beauty`) · JOGUN SELECT · 헤더 방문자 뱃지 · GA4 `GTM-P8JQVBX9`. ⑥ 검증 `verify_v9.py` **232/232** · `verify_v98_i18n.py` **1008/1008** · `verify_v99_video.py` **144/144** · `verify_v95_contrast.py` AA 실패 0 (135 타깃 · 경고 배너 12타깃 worst-case 9.18~16.07:1 · ko/en/ja 각각).
- **v10.3 (게임 링크 3종 Cloudflare 교체)** — 사용자 요청 "카고랑 다른것도 옮기고 한번에 버튼새주소로 교체하는게 안좋아?"로 낚시 게임 3종을 Vercel 에서 **Cloudflare Workers Static Assets** 로 옮긴 뒤 홈페이지 링크를 새 주소로 한 번에 바꿨습니다. ① `games.js` `GAMES` 의 `url` 3개 + 홈 `01 GAMES` 2×2 타일 `a.htile` 의 `href` 3개 — `ABYSS` `https://abyss-web.misterjogun.workers.dev/` · `OVERCAST` `https://overcast-bass.misterjogun.workers.dev/` · `BREAKWATER CARGO` `https://breakwater-cargo.misterjogun.workers.dev/` (기존 `*.vercel.app` 주소에서 교체). ② `games.js` 내용이 바뀌어 캐시 무력화 `games.js?v=991` → `games.js?v=1030` (i18n.js·미리보기 mp4 `?v=991` 은 그대로). ③ 그대로 — 디자인·레이아웃·문구·`KR|EN|JP`·Tallywire 방문자 뱃지·미리보기 영상·GA4 `GTM-P8JQVBX9`·장르 라벨(v10.2)·`target="_blank" rel="noopener noreferrer"`·살롱 앱(`dye-calc`·`zerobalance-salon`·`zerocount`) 링크. ④ 검증 `verify_v9.py` **218/218** · `verify_v98_i18n.py` **1008/1008** · `verify_v99_video.py` **144/144** · `verify_v95_contrast.py` AA 실패 0 (구 Vercel 주소를 하드코딩해 기대하던 3개 테스트 스크립트는 새 주소로 갱신).
- **v10.2 (홈 게임 타일 장르 태그)** — 사용자 피드백 "이렇게 있으면 헷갈려서"(`attachments/2026-12-26/IMG_6381-295e0238eeed473c8ebe7bd9b4b7d824.jpg` — 홈 `01 GAMES` 2×2 카드 왼쪽 위 `01`·`02`·`03` 숫자 배지가 바로 아래 `01` 섹션 번호와 겹쳐 어떤 게임인지 헷갈림)로 숫자 배지를 **다국어 장르 태그 알약(`.htile-genre`)**으로 바꿨습니다. ① **ABYSS → `선상 지깅`**(EN `Jigging` · JP `ジギング`) · **OVERCAST → `배스 낚시`**(EN `Bass` · JP `バス釣り`) · **BREAKWATER CARGO → `방파제 원투`**(EN `Breakwater` · JP `防波堤`) — `i18n.js` 에 `home.genreAbyss` · `home.genreOvercast` · `home.genreBreakwater` 3키 추가, 스크립트 캐시 갱신 `i18n.js?v=1020`. ② **4번 `COMING SOON` 타일의 `04` 번호 제거** — `COMING SOON`(JA `準備中`) 한 줄만 남기고 `aria-label` 도 `COMING SOON, 준비 중`(`home.soonAria`). ③ 스타일 — 데스크톱은 다크 반투명 알약(`rgba(8,10,12,.76)` · blur 6px · 999px · inset 헤어라인)에 5px **라임 점** + 흰 글씨 `#F5F7F8` 700 · 10.5px · 높이 22px · top/left 8px. 모바일 390×844(타일 170×106px)는 게임 로고를 가리지 않도록 라임 점을 빼고 9px · 높이 18px · top/left 4px 로 축소(폭 KR 46~54px · EN 36~66px · JP 39~48px) — ABYSS 스우시 · OVERCAST · BREAKWATER CARGO 워드마크와 겹침 0. 하단 `ABYSS PLAY` · `OVERCAST PLAY` · `BREAKWATER PLAY` 칩은 그대로. ④ WCAG AA 실측 125개 텍스트 타깃 통과(장르 알약 3개 worst-case 16.18 · 15.15 · 12.15:1). ⑤ 그대로 — v10.1 헤더 방문자 알약 `● 2,971` · 4개 뷰 `KR | EN | JP` 스위처 · Tallywire · GA4 `GTM-P8JQVBX9` · `#games` 미리보기 영상(`games.js?v=991`) · 푸터 1줄. 검증 `verify_v9.py` **218/218** · `verify_v98_i18n.py` **1008/1008** · `verify_v99_video.py` **144/144** · `verify_v95_contrast.py` AA 실패 0.
- **v10.1 (방문자 수 ↔ 언어 스위처 자리 교체)** — 사용자 요청 "방문자 숫자 크기가 넘크다 ㅋㅋㅋ방문자 자리랑 언어변환 자리랑 바꾸자 ㅋㅋ"로 두 자리를 맞바꿨습니다. ① **방문자 수는 상단 고정 헤더 오른쪽 `▶ VOICE` 왼쪽**으로 — 아주 작고 깔끔한 1줄 알약 `● 2,831`(**6px 맥박 라임 점 `visitsPing` + 숫자만** · tabular-nums **12.5px/700**(모바일 12px) · 라임 헤어라인 `rgba(200,255,46,.38)` · 다크 표면 `#1E2228` · 높이 30px(모바일 28px)). 전체 문구는 화면에 쓰지 않고 접근성용 `aria-label` · `title` 로만 — KR `누적 2,831명 방문` · EN `Total 2,831 visits` · JP `累計 2,831 回アクセス`(i18n.js 에 `visits.aria` 키 3개 추가 · `i18n.js?v=1010`). 헤더에 있으니 4개 뷰 모두에서 보입니다(다른 뱃지·푸터 중복 없음). ② **`KR | EN | JP` 스위처는 홈(`/`) 히어로 패널 최상단 중앙(`.hero-lang`)**으로 — 활성 언어는 형광 라임 알약, 알약 높이 46px · 버튼 40px(모바일 42/36px, 360px 48px 폭) 탭 영역. `#games` · `#beauty` · `#select` 에서도 언어를 바꿀 수 있게 **각 하위 뷰 맨 위 중앙(`.sub-lang`)**에 같은 스위처를 두었고 버튼 4그룹(12개)은 `applyLang()` 이 `aria-pressed` 를 함께 맞춥니다. ③ 그대로인 것 — Tallywire 호출·세션 로직(`hit` 세션당 1회 · 새로고침 `get` · 라우트 이동 0회 · 장애 시 숨김) · KR/EN/JP 자동 감지·`?lang=`·`localStorage.jogun_lang`·Noto Sans JP · GA4 `GTM-P8JQVBX9` · `#games` 미리보기 영상(`games.js?v=991` 그대로) · 푸터 1줄. 검증 `verify_v9.py` · `verify_v98_i18n.py` · `verify_v99_video.py` · `verify_v95_contrast.py`(헤더 뱃지 숫자 대비 타깃) 갱신 · 로컬 4종 전부 통과(213/213 · 981/981 · 144/144 · AA 실패 0).
- **v10.0 (방문자 뱃지 상단 이동·확대)** — 푸터 한 줄 끝에 있던 Tallywire 방문자 수(`● 누적 N,NNN명 방문`)를 **홈(`/`) 히어로 패널 최상단 중앙(`.hero-visits`)** 으로 옮기고 조금 더 크고 또렷하게 만들었습니다. 뱃지는 **형광 라임 헤어라인 테두리 + 반투명 다크 표면** 알약, **맥박 치는 라임 점(`visitsPing` · 8px)**, **tabular-nums 굵은 흰색 숫자(데스크톱 18px · 모바일 17px)**, 라벨 14.5px(모바일 13px · 360px 12px) — 390×844 한 줄, 가로 오버플로 0. Tallywire 호출·`sessionStorage` 로직은 **그대로**(`hit` 는 세션당 1회, 새로고침은 `get` 만 · 실패 시 숨김). 문구는 기존 `i18n.js` 의 `foot.visits` 키를 그대로 써 KR `누적 2,809명 방문` · EN `Total 2,809 visits` · JP `累計 2,809 回アクセス`(i18n.js·games.js 무변경). **홈에서만** 보이고 `#games` · `#beauty` · `#select` 와 푸터에는 넣지 않아 화면이 깔끔합니다. 푸터는 `© 2026 JOGUN STUDIO` · 인스타 아이콘 · `@soowan_jg` · `@jogun.studio` · `협업·배너 문의` 그대로. 검증 `verify_v9.py` · `verify_v98_i18n.py` · `verify_v99_video.py` · `verify_v95_contrast.py`(히어로 뱃지 대비 타깃 2개 추가) 갱신.
- **v9.9.1 (iOS Safari 핫픽스)** — 아이폰 사파리에서 `#games` 미리보기 영상이 움직이지 않고 정적 썸네일만 보이던 문제를 고쳤습니다. ① **캐시 무력화** — `games.js?v=991` · `i18n.js?v=991` 스크립트와 두 mp4(`?v=991`) URL 에 버전을 붙여, 아이폰 사파리에 남아 있던 예전 `games.js`(영상 정보 없음) · 예전 mp4 캐시가 쓰이지 않게 했습니다. ② **iOS WebKit 자동재생 강화** — `<video>` 마크업에 `muted · autoplay · loop · playsinline · webkit-playsinline` 속성을 미리 박고, `src` 를 붙이기 전에 `muted` · `defaultMuted` · `playsInline` · `loop` · `autoplay` 를 **속성과 DOM 프로퍼티 양쪽으로** 다시 확정합니다. `load()` 뒤 즉시 `play()` 하고, `loadedmetadata` · `loadeddata` · `canplay` · `canplaythrough` 마다 아직 멈춰 있으면 다시 `play()` 합니다. `#games` 가 보일 때는 `preload="auto"` 로 올리고(홈 첫 랜딩·다른 뷰는 `metadata` 유지), 첫 터치(touchstart · pointerdown · click) · 스크롤 · `pageshow` · `visibilitychange` · `focus` 때 멈춰 있는 영상을 다시 `play()` 합니다(아이폰 저전력 모드 · 자동재생 ‘안 함’ 대응). ③ 레이어 — 정적 썸네일 `img` 는 `z-index:0`, 영상은 `z-index:1; background:transparent; opacity:1` 로 두고, `@media (prefers-reduced-motion: no-preference)` 에서 `display:block` 을 명시했으며 `reduce` 는 그대로 존중합니다(이때는 요청 0). 검증 `dev/verify_v99_video.py`(차단→터치 해제 시뮬레이션 포함 144건 PASS).
- **v9.9 (iOS Safari 핫픽스로 현재 v9.9.1)** — `#games` 피처 카드의 `ABYSS` · `OVERCAST` 미디어에 **자동 재생 · 무음 · 반복(loop) 미리보기 영상**을 넣었습니다. `assets/video/abyss-preview.mp4`(960×600 · 24fps · 5.96초 · 1.63MB) · `assets/video/overcast-preview.mp4`(960×600 · 24fps · 6.79초 · 1.09MB) — 둘 다 H.264 `Main@3.1` · `yuv420p` · `+faststart` · 오디오 트랙 없음. 라이브 게임(`https://abyss-jigging.vercel.app/` · `https://overcast-bass.vercel.app/`)에서 캡처한 실제 플레이 장면(ABYSS — 맑음·낮 3인칭 앵글러의 캐스팅 → 거리 링 → 낚시줄 입수 · OVERCAST — 흐린 낮 저수지에서 캐스팅 파워 → 루어 투척 → 착수)이고, 시작과 끝은 0.3~0.45초 크로스페이드로 이어 반복이 끊기지 않습니다. 영상은 피처 카드의 정적 썸네일(포스터) **위에 덮이고 `pointer-events:none`** — 칩(`ABYSS NOW PLAYING` · `OVERCAST NOW PLAYING`) · 카드 링크 · GA4 `select_content`(`abyss` · `overcast`)는 그대로입니다. **홈 첫 랜딩(`#home`)에서는 영상을 받지 않습니다**(`data-src` 지연 부착 → `#games` 뷰가 보일 때만 `src` 를 붙이고 재생 · 다른 뷰로 가면 일시정지). `prefers-reduced-motion: reduce` 이면 영상을 숨기고 정적 포스터만 보여 줍니다(요청도 0). `KR/EN/JP` 전환으로 카드를 다시 그릴 때는 `currentTime` 을 이어서 재생합니다. `BREAKWATER CARGO` 는 기존 정적 썸네일 그대로. `games.js` 각 게임의 `preview` 한 줄로 켜고 끕니다.
- **v9.8** — **KR · EN · JP 3개 언어 전환**을 넣었습니다. 헤더 오른쪽 `▶ VOICE` 옆에 작은 **`KR | EN | JP`** 알약 스위처(활성 언어는 형광 라임 `#C8FF2E` 알약 + 다크 잉크, 높이 34px · 모바일 30px, 390px·360px 한 줄). 첫 방문에는 저장된 선택(`localStorage` `jogun_lang`) · `?lang=ko|en|ja` 쿼리 · `navigator.languages[0]` 순서로 언어를 정하고(`ja*` → ja · `en*` → en · 그 외 ko), 스위처를 누르면 **새로고침 없이** 4개 뷰(`/`, `#games`, `#beauty`, `#select`)의 모든 문구 · `<html lang>` · `document.title` 이 즉시 바뀌고 `localStorage` 에 저장됩니다. 문구 사전은 **`i18n.js`**(`window.JOGUN_I18N` — 평면 키 + `edu` · `gameDesc` · `salonDesc` · `selectTitle`), static 문구는 HTML 의 `data-i18n` / `data-i18n-html` / `data-i18n-aria|alt|title` 속성으로 연결됩니다. 브랜드명(`JOGUN STUDIO`, `ABYSS`, `OVERCAST`, `BREAKWATER CARGO`, `Mix lab`, `ZeroBalance`, `ZEROCOUNT`, `JOGUN SELECT`, `@jogun.studio`, `@soowan_jg`)·경로·외부 링크·제휴 링크·GA4(`select_content` `content_id`, `item_name` 은 언어와 무관하게 한국어 원문 유지) 그대로. 일본어는 **Noto Sans JP**(Google Fonts, `display=swap`, ja 일 때만 요청) + `Hiragino Kaku Gothic ProN` · `Yu Gothic` 폴백, 한국어 Pretendard 서브셋은 손대지 않았습니다. 금지어 0건 · 3개 언어 4개 뷰 × 1440/390/360 검증 · WCAG AA 대비 123개 타깃(언어별) 통과.
- **v9.7** — 홈 `01 GAMES` 2×2 그리드의 **03번 `COMING SOON` 칸을 `BREAKWATER CARGO`**(`https://breakwater-cargo.vercel.app/` · `./thumbs/breakwater-cargo.webp` · GA `home-grid-breakwater`) 실 타일로 교체했습니다(`04`는 `COMING SOON` 유지). `#games`에는 `G·03 — 3D SURF CASTING` **BREAKWATER CARGO**(방파제에서 카고채비로 감성돔을 노리는 3D 원투낚시 · 이미지 왼쪽, `G·02 OVERCAST` 아래 48px 호흡)를 추가해 **낚시 게임 3종**(`ABYSS` → `OVERCAST` → `BREAKWATER CARGO`)이 됐고, 홈·`#games` 리드·`<meta>`·OG를 `낚시 게임 3종`으로 맞췄습니다. 홈 **`02 교육·앱 보기 ↗` · `03 추천템 보기 ↗`** 버튼도 `01 게임 보러가기 ↗`와 **똑같은 `.pill--lime`**(데스크톱 17px/700 · 패딩 16 32 16 34 · 2px `#C8FF2E` 테두리 + 라임 글로우 + 라임 글씨, 모바일 16px/700 · 높이 56px · 전폭, 호버·탭 시 라임 채움 + 다크 잉크)으로 통일했습니다. 모바일 170px 타일에서는 03번 칩 라벨이 `BREAKWATER PLAY`로 짧아집니다(`.chip-l`/`.chip-s`). 썸네일은 공식 OG가 없어 라이브 타이틀 화면(1600×1000)을 Playwright로 캡처해 960×600 webp로 크롭·최적화했습니다. Pretendard 서브셋 재생성 · WCAG AA 대비 실측 115개 타깃 통과.
- **v9.6** — 홈 `01 GAMES` 미디어를 **2×2 게임 그리드**로 바꿨습니다(`.row-media.hgrid` · `.htile`). 1번 칸은 **ABYSS**(`./thumbs/abyss-v2.webp` → `https://abyss-jigging.vercel.app/` 새 창 · GA `home-grid-abyss`), 2번 칸은 **OVERCAST**(`./thumbs/overcast.webp` → `https://overcast-bass.vercel.app/` 새 창 · GA `home-grid-overcast`) — 두 타일 모두 하단 얇은 다크 그라데이션(`.htile-shade`)과 작은 `ABYSS PLAY` / `OVERCAST PLAY` 칩(`.media-chip`), 왼쪽 위 `01`/`02` 번호 배지. 3·4번 칸은 클릭되지 않는 **`COMING SOON`** 비활성 타일(`#14171B` · `1px dashed rgba(255,255,255,.14)` · `03`/`04` + `COMING SOON`). 그리드 간격 데스크톱 `12px` · 모바일 `10px`, 타일 16:10, 가로 오버플로 0. `01` 행의 **`게임 보러가기 ↗`** 버튼은 **형광 라임 `#C8FF2E` 2px 테두리 + 라임 글로우 + 17px/700 라임 글씨**(모바일 16px/700 · 전폭)로 가장 눈에 띄는 CTA(`.pill--lime`, 호버·탭 시 라임 채움 + 다크 잉크)이고, `02`·`03` 보조 버튼은 기존 차콜 톤이었습니다(v9.7에서 `02`·`03`도 같은 라임 스타일로 통일). 설명 문구·GA `content_id`·히어로·금지어 0건 등 v9.5.1 상태는 모두 유지.
- **v9.5.1** — 히어로 카드 배경에 깔려 있던 장식용 곡선 스트라이프(`.hero-panel:before` 의 `repeating-radial-gradient`)를 제거해 **민무늬 딥 차콜 패널**(`#181B1F`)로 정리하고, 히어로 로고를 **프레임리스**로 바꿨습니다(`assets/jogun-logo-hero.webp` — `jogun-logo-v2.png` 에서 어두운 사각 배경을 투명하게 빼낸 글자만의 로고 · `dev/make_logo_hero.py`). `.emblem` 의 둥근 사각 프레임·`border-radius`·`box-shadow` 와 로고 밑 타원 그림자(`.emblem-wrap:after`)를 없애고, 로고 주변 여백(데스크톱·모바일 `.emblem-wrap` 패딩/간격, `.hero-in` 간격·패딩)을 넓혔습니다. 상단 배지·파비콘·OG 는 기존 `jogun-logo-v2.png` 그대로.
- **v9.5** — v9.4(`4622034`)의 레이아웃·구성은 그대로 두고 색을 **딥 차콜 × 형광 라임**(`theme3-charcoal-lime`)으로 바꿨습니다. 같은 배포에서 `GAMES` 를 낚시 게임 2종(`ABYSS` · `OVERCAST`)으로 정리하고, 두 게임을 **피처 2장 쇼케이스**로 다시 배치했습니다.
- v9 (2026-12-24 오전) — `IMG_6241` Apple 스튜디오 무드의 **투톤 게이트웨이**(순백 + 라이트 그레이)로 만든 뒤, 같은 날 색감 시안 3종(웜 샌드 / 쿨 오션 / 딥 차콜 × 형광 라임) 중 사용자가 **딥 차콜 × 형광 라임**을 골라 v9.5 로 반영했습니다.

## 무드 — 딥 차콜 × 형광 라임

- 캔버스 `#101214` · 대체 표면(히어로 패널) `#181B1F` · 카드 `#1E2228` · 헤어라인 `rgba(255,255,255,.10)`
- 잉크 `#F5F7F8` · 뮤트 `#9BA3AE` · 대형 타이틀 둘째 줄 `#8E97A3`
- 형광 라임 `#C8FF2E` (공식 메탈 로고 `jogun-logo-v2.png` 의 `STUDIO` 네온 라임과 1:1) — 화면 위 다크 잉크는 `#0A0B0D`
  - 라임은 **핵심 CTA 알약**(`게임 바로 하기` · `지금 플레이하기` · `클래스 신청하기` · VOICE 재생) · 홈 `01`·`02`·`03` **`게임 보러가기 / 교육·앱 보기 / 추천템 보기 ↗`**(라임 테두리 + 글로우, `.pill--lime`) · **활성 표시**(활성 내비 · 방문자 점 · 데스크톱 장르 태그의 라임 점), **`G·01 / G·02 / G·03` 번호**에만 쓰고 나머지는 매트 차콜/화이트로 절제.
- 다크 보정 두 가지
  - **인물 컷아웃**(`#beauty` · 홈 `02 BEAUTY & SALON`): 흑백 인물 원본이 어두워 사라지지 않도록 스튜디오 스포트라이트 그라데이션 타일 위에 올림(`.row-media.is-cut`).
  - **상품 사진**(홈 `03 JOGUN SELECT` · `#select` 5 PICKS): 흰 배경 사진이 다크 위에서 깨지지 않도록 **흰 타일** 유지(`.row-media.is-pad` · `.sel-media`).
- `<meta name="theme-color" content="#101214">` · Pretendard 한글 서브셋(400/500/600/700/800) 투톤 대형 산세리프 타이틀 · 18~28px 라운드 · 넉넉한 여백.
- WCAG 2.1 AA 대비 실측 **135개 텍스트 타깃 통과** (최소 worst-case **4.68:1**, v10.2 장르 태그 알약 3개 · v10.4 홈 화면에 추가 경고 배너 12개 타깃 — worst-case **9.18~16.07:1** 포함 · ko/en/ja 각각).

## 화면 구성 — 해시 라우터(JS SPA) 4개 뷰

| 해시 | 화면 | 내용 |
|---|---|---|
| `#home` (기본, 해시 없음) | 게이트웨이 | 히어로(투톤 타이틀 **"낮엔 머리 자르고, / 밤엔 게임 만듭니다."** + 라임/차콜 알약 2개 + 메탈 엠블럼 · 패널 상단 `KR\|EN\|JP` 아래에 v10.4 **홈 화면에 추가 경고 배너** `#warn-home`) → `01 GAMES`(2×2 게임 그리드 — 장르 태그 `선상 지깅` ABYSS · `배스 낚시` OVERCAST · `방파제 원투` BREAKWATER CARGO + `COMING SOON` + 라임 `게임 보러가기 ↗`) → `02 BEAUTY & SALON`(라임 `교육·앱 보기 ↗`) → `03 JOGUN SELECT`(라임 `추천템 보기 ↗`) 지그재그 3행 |
| `#games` | 게임만 100% | 맨 위(v10.4) **홈 화면에 추가 경고 배너** `#warn-games` — `⚠ 홈 화면에 추가해서 플레이하세요` / `인스타·카톡 앱 안에서 그냥 열면 잡은 도감·기록이 날아갈 수 있어요! 사파리·크롬으로 열어 [홈 화면에 추가]로 저장해 두세요.` + `iPhone ⋯/공유 → 홈 화면에 추가` · `Android ⋮ → 홈 화면에 추가 / 앱 설치` → **피처 3장 쇼케이스** — `G·01` **ABYSS**(이미지 왼쪽 · 3D 선상 지깅) 아래 `G·02` **OVERCAST**(이미지 오른쪽 반전 · 3D 배스 낚시) 아래 `G·03` **BREAKWATER CARGO**(이미지 왼쪽 · 3D 원투낚시) → `홈으로` |
| `#beauty` | 미용·교육·살롱 앱만 100% | `01 EDUCATION`(JOGUN 인물 사진 스포트라이트 · 4과정 2×2 · PREP/FEE · CTA 3개) → `02 SALON APPS`(Mix lab · ZeroBalance · ZEROCOUNT) → `홈으로` |
| `#select` | 추천템만 | `JOGUN SELECT` 5 PICKS(5열 → ≤1024 3열 → ≤760 2열 · 흰 타일) + 제휴 고지 + `홈으로` |

- **게임 목록 (v10.3 · Cloudflare)**: 낚시 게임 **3종** — `ABYSS`(`https://abyss-web.misterjogun.workers.dev/`) → `OVERCAST`(`https://overcast-bass.misterjogun.workers.dev/`) → `BREAKWATER CARGO`(`https://breakwater-cargo.misterjogun.workers.dev/` · 방파제 카고채비 감성돔 원투낚시). 2026-12-27 Vercel 무료 팀 Fast Data Transfer 한도 대비로 Cloudflare Workers Static Assets 로 이전(v10.3). 셋 다 외부 새 창(`target="_blank" rel="noopener noreferrer"`). 데스크톱은 세 장 모두 같은 폭의 큰 커버(`.feat` · 이미지/글 반전: G·01 왼쪽 · G·02 오른쪽 · G·03 왼쪽, G·02와 G·03 사이 48px 간격), 모바일(≤860)은 셋 다 1열(이미지가 글 위 전폭). 카드 그리드(`.gcard`)는 이제 `#beauty` 의 SALON APPS 에만 쓰므로 `#games` 에 고아 카드는 0장.
- **내린 게임 (v9.5 · 2026-12-24 사용자 요청)**: `AR STRIKE` · `펜싱` · `양몰이 울타리` — `games.js` 의 `GAMES` 에서 빼고 주석 블록(`내림 (v9.5)`)으로 보관. 게임 번들(`games/`)·썸네일(`thumbs/`)은 그대로 있어 주석만 풀면 되살릴 수 있다. 홈·`#games` 문구, `<meta name="description">`·`og:description`·`twitter:description`, 이 README 에는 남기지 않았다(화면 내 0건).
- 공통 문구: 홈 `01 GAMES`·`#games` 리드 `ABYSS — 3D 선상 지깅 · OVERCAST — 3D 배스 낚시 · BREAKWATER CARGO — 방파제 감성돔 원투낚시. 낚시 게임 3종, 브라우저에서 바로 플레이, 설치 없음.` · 제목 `설치 없이 바로 켜는, 무료 웹 낚시 게임.`
- **홈 `01 GAMES` 그리드 (v10.2)**: `.row-media.hgrid` 안 4칸 — `선상 지깅` ABYSS · `배스 낚시` OVERCAST · `방파제 원투` BREAKWATER CARGO(셋 다 새 창 플레이 타일, GA `home-grid-abyss`/`home-grid-overcast`/`home-grid-breakwater`, 왼쪽 위 장르 태그 알약 `.htile-genre` — KR/EN/JP) · `COMING SOON`(비활성 타일, `#14171B`, 링크 없는 `div.htile.is-soon`, 번호 없음). 홈 01·02·03 버튼 모두 `.pill--lime`, 호버 시 타일 라임 링 + `PLAY` 칩 라임 채움, 라임 CTA 호버 시 라임 채움 + 다크 잉크.
- 상단 내비(고정): 라운드스퀘어 메탈 로고 + `JOGUN STUDIO` → `#home` · `GAMES` → `#games` · `BEAUTY & SALON` → `#beauty` · `SELECT` → `#select` · 방문자 수 알약 `● 2,831`(v10.1) · `▶ VOICE`(실제 `assets/jogun-voice-intro.mp3` 재생/정지, 재생 중 `❚❚` · 라임).
- **해시 라우터**: 링크 클릭 → `location.hash` 전환, `hashchange` 로 뷰 표시/숨김. **뒤로가기 · 앞으로가기 · 새로고침 · 해시 직행** 모두 그대로 동작. 알 수 없는 해시는 홈으로. 뷰가 바뀌면 맨 위로 스크롤하고 `document.title` 갱신, GA4 `page_view` 이벤트를 보냅니다.
- **푸터(공통 1줄)**: `© 2026 JOGUN STUDIO` · 인스타 아이콘 · `@soowan_jg` · `@jogun.studio` · `협업·배너 문의`.
- **방문자 뱃지(v10.1 · 헤더 공통)**: 상단 헤더 오른쪽 `▶ VOICE` 왼쪽 `.nav #visits` — `● 2,831` 작은 1줄 알약(숫자만 · 12.5px/700 · 모바일 12px · 6px 맥박 라임 점 · 라임 헤어라인 · 다크 표면). 전체 문구 `누적 2,831명 방문` / `Total 2,831 visits` / `累計 2,831 回アクセス` 는 `aria-label` · `title`(i18n.js `visits.aria`). Tallywire `jogun-studio-misterjogun/home` · 세션당 1회 `hit`, 로컬은 `get` 만 · 장애 시 숨김. 4개 뷰 모두에서 헤더에 보입니다.
- **언어 스위처(v10.1 · 히어로/하위 뷰 상단 중앙)**: 홈은 히어로 패널 최상단 중앙 `.hero-lang`, `#games` · `#beauty` · `#select` 는 각 뷰 맨 위 중앙 `.sub-lang` — `KR | EN | JP | ZH`(v10.5 중국어 간체 추가 · 활성 언어 형광 라임 알약 · 알약 46px/버튼 40px, 모바일 42/36px, 390/360px 한 줄). 누르면 새로고침 없이 4개 뷰 문구·`<html lang>`·`document.title` 즉시 전환, `localStorage` `jogun_lang` 저장.
- **역할 표기**: `아이롱펌 강사` 단독 (`살롱 원장`·`메이커` 0건).
- **금지어 0건**: `수완손으로완성하다`, `word008sky`, `광주 수완`, `수완`, `litt.ly`, `바다 손맛`, `sonmat`, `mailto:`, `살롱 원장`, `메이커`, 내린 게임 이름(`AR STRIKE`, `펜싱`, `양몰이`).
- **추적**: `Google Analytics` `GTM-P8JQVBX9` — `[data-track]` 클릭 시 `select_content`(히어로·행 버튼 `view-*` · 홈 그리드 타일 `home-grid-abyss`/`home-grid-overcast`/`home-grid-breakwater` · 게임 `abyss`/`overcast`/`breakwater-cargo` · 살롱 앱 · 교육 CTA 3개 · SELECT `select-*` · 푸터 `footer-collab`, `content_id` = `data-track` 값), 뷰 전환 시 `page_view`.
- **보호**: 앱 스크립트 난독화(`dev/build.py` · javascript-obfuscator) · `games/ar-strike.html` 도메인 잠금(`misterjogun-stack.github.io`) 유지(지금은 목록에서 내림).
- **파비콘**: `assets/favicon-32.png` · `favicon-64.png` · `apple-touch-icon.png`(180).
- **OG 공유 썸네일**: `assets/og-jogun-studio.jpg`(1200×630) — v9.5 딥 차콜 × 형광 라임 히어로 기준 재캡처(`dev/make_og.py` · `jogun-logo-v2.png` 선명하게 유지).

## 폴더

```
jogun-studio-gazu/
├─ index.html              배포용 (앱 스크립트 난독화) ← dev/build.py 산출물
├─ games.js                ★ 데이터: JOGUN_CONTACT · JOGUN_VOICE · JOGUN_EDU · JOGUN_SELECT · GAMES
├─ i18n.js                 ★ 다국어 문구 사전 (v9.8 · v10.4 warn.* 경고 배너 · v10.5 zh): window.JOGUN_I18N — ko · en · ja · zh(简体中文)
├─ assets/
│   ├─ jogun-logo-v2.png         공식 메탈 로고 배지 (JOGUN 실버 + STUDIO 네온 라임 · 512×512 라운드스퀘어 · 내비 `.brand-mark`)
│   ├─ jogun-logo-hero.webp      히어로 전용 프레임리스 로고 (배경 투명 · 글자만 크롭 910×698 = 455×349 @2x) ← dev/make_logo_hero.py
│   ├─ portrait-cutout.webp      JOGUN 흑백 프로필 컷아웃 (1320×1658) — 02 BEAUTY & SALON · EDUCATION
│   ├─ select-01.webp ~ select-05(webp|jpg)  JOGUN SELECT 상품 사진 (480×480 · 03번은 .jpg)
│   ├─ favicon-32.png · favicon-64.png · apple-touch-icon.png  (v9.1 텍스트 블록 타이트 크롭 · 링크에 `?v=2`)
│   ├─ og-jogun-studio.jpg       OG 공유 썸네일 (1200×630 · v9.5 딥 차콜 × 형광 라임 히어로)
│   ├─ jogun-voice-intro.mp3     ▶ VOICE 환영 인사 (3.6초)
│   ├─ video/abyss-preview.mp4 · overcast-preview.mp4   #games 피처 카드 루프 미리보기 (v9.9 · 960×600 · 24fps · 무음 · H.264)
│   └─ fonts/pretendard-{400,500,600,700,800}-ko.woff2  Pretendard 한글 서브셋(글자 ~593자 · 각 ~54–58KB · v10.4 재생성 · 링크 `?v=1040`)
├─ thumbs/*.webp            카드 키아트 (ABYSS = thumbs/abyss-v2.webp · OVERCAST = thumbs/overcast.webp · BREAKWATER CARGO = thumbs/breakwater-cargo.webp · 960×600)
├─ games/                   게임 번들 (아직 목록에 없는 ar-strike.html 보호 빌드 · fencing · sheep-fence 포함)
├─ src/index.src.html       읽기 쉬운 원본 → dev/build.py 로 index.html 생성
├─ dev/                     build.py · build_fonts.py · obfuscate.js · obf.json · make_og.py · verify_v9.py · verify_v95_contrast.py · verify_v98_i18n.py · verify_v99_video.py (저장소 미포함)
├─ shots/                   검증 스크린샷 (저장소 미포함)
└─ .gitignore               dev/ · src/ · shots/ · deploy.* 는 저장소에 안 올라감
```

## 고치는 법

- **게임 추가·제거**: `games.js` 의 `GAMES` 배열 (`id, title, cat, tag, desc, thumb, url, source`). `cat: 'games'` 항목이 `#games` 의 피처 카드가 됩니다 — **첫 번째 = `G·01` ABYSS(이미지 왼쪽)**, 그다음부터 `G·02`(이미지 오른쪽 반전) · `G·03`(이미지 왼쪽) … 번갈아 이어집니다. `cat: 'salon'` 은 `#beauty` 의 02 SALON APPS 3열(`.cards3`). 내린 게임은 `games.js` 의 «내림 (v9.5)» 주석 블록에 있습니다.
- **EDUCATION 문구·과정·CTA**: `games.js` 의 `JOGUN_EDU` (`eyebrow, title, tagline, lead, courses[], prep, cost, ctas[]`).
- **JOGUN SELECT 아이템·링크·사진**: `games.js` 의 `JOGUN_SELECT` (`items[]` — `id, tag, title, img, url`, 선택 `alt`, `disclaimer`).
- **다국어 문구 (v9.8 · v10.5 zh)**: `i18n.js` 의 `ko` · `en` · `ja` · `zh` 네 덩어리에 같은 키를 함께 넣습니다. (`zh` 는 시스템 중국어 폰트 사용 — 추가 웹폰트 없음) 정적 문구는 `src/index.src.html` 의 해당 요소에 `data-i18n="키"`(텍스트) · `data-i18n-html="키"`(`<br>`·`<span class="g">` 포함) · `data-i18n-aria|alt|title="키"` 를 달고, 게임·교육·살롱 앱·추천템의 en/ja 는 `edu` · `gameDesc` · `salonDesc` · `selectTitle` 에서 덮어씁니다(빠진 항목은 `games.js` 값). 링크는 `?lang=ko|en|ja` 로 바로 열어볼 수 있습니다.
- **보이스 인사 교체**: `assets/jogun-voice-intro.mp3` 파일만 바꾸면 됩니다.
- **링크 공유**: 게임용 `https://misterjogun-stack.github.io/jogun-studio/#games` · 미용·교육용 `https://misterjogun-stack.github.io/jogun-studio/#beauty` · 홈은 주소 그대로.
- **디자인 색 바꾸기**: `src/index.src.html` 의 `:root` 토큰(`--white · --panel · --panel-2 · --panel-3 · --ink · --gray-h · --gray · --gray-l · --line · --sea`)과 각 규칙의 색 값. v9.5 값은 `/workspace/jogun-mockups/v9-colors/theme3-charcoal-lime/theme.css` 와 1:1.
- **한글 서브셋 폰트 다시 만들기**: 새 한글 문구를 추가했는데 Pretendard 로 보이게 하려면 `python3 dev/build_fonts.py` (원본 Pretendard TTF → `assets/fonts/pretendard-*-ko.woff2`). 다시 안 만들어도 빠진 글자는 시스템 폰트로 자연스럽게 대체됩니다.
- **OG 썸네일 다시 만들기**: `python3 dev/make_og.py`.
- **재빌드**:
  ```bash
  python3 dev/build.py          # 난독화 빌드 (index.html)
  python3 dev/build.py --plain  # 디버그용 비난독화
  ```
- **검증**:
  ```bash
  python3 dev/verify_v9.py                 # 로컬 검증 (4개 뷰 · 라우터 · VOICE · 폰트 · 금지어 · v9.5 색)
  python3 dev/verify_v9.py --live          # 라이브 검증 + 캡처 (shots/live-v95-lime-*.png)
  python3 dev/verify_v95_contrast.py       # WCAG AA 대비 실측 (로컬)
  python3 dev/verify_v95_contrast.py --live  # WCAG AA 대비 실측 (라이브 · shots/v95-qa/contrast-report.json)
  python3 dev/verify_v95_contrast.py --live --lang=ja   # 특정 언어로 대비 실측 (ko|en|ja|zh)
  python3 dev/verify_v98_i18n.py           # 다국어 검증 (자동 감지 · ?lang · 스위처 · localStorage · 4언어×4뷰×3폭)
  python3 dev/verify_v98_i18n.py --live    # 라이브 검증 + 캡처 (shots/live-v98-*.png)
  python3 dev/verify_v99_video.py          # v9.9 미리보기 영상 검증 (홈 다운로드 0 · #games 재생/루프/무음/치수 · 클릭 GA4 · 언어 전환 · reduced-motion)
  python3 dev/verify_v99_video.py --live   # 라이브 검증 + 캡처 (shots/live-v99-desktop-games-video.png · live-v99-mobile-games-video.png)
  ```
  라이브 검증은 세션 플래그(`jogun-studio:visits-counted`)로 Tallywire `hit` 을 부르지 않아 방문자 수를 올리지 않습니다(운영 카운터는 그대로 활성).

## 수정 후 배포

```bash
cd /workspace/jogun-studio-gazu
python3 dev/build.py       # src/index.src.html → index.html 재빌드 (난독화)
git add -A && git commit -m "…"
git push origin main       # GitHub Pages(misterjogun-stack.github.io/jogun-studio) 자동 배포 (1~2분)
```

- 주의: `games/ar-strike.html` 은 도메인 잠금(`misterjogun-stack.github.io`)이 걸려 있어 미리보기 도메인에서는 실행되지 않습니다. 라이브에서 정상 동작합니다(지금은 목록에서 내린 상태).

## 이전 버전 기록 (요약)

- **v10.5** — 중국어 간체(`zh` · 스위처 `ZH`) 추가 — `i18n.js` `zh` 사전(평면 키 80 + edu · gameDesc · salonDesc · selectTitle) · 스위처 4곳 `KR | EN | JP | ZH` · `zh*` 자동 감지 · `?lang=zh` · `localStorage` · 시스템 중국어 폰트(추가 웹폰트 0) · `i18n.js?v=1050` · 검증 232/1341/155 · AA 실패 0(ko/en/ja/zh).
- **v10.4** — 홈 화면에 추가 경고 배너 `.hswarn` — 홈 히어로 패널 상단(`#warn-home`) · `#games` 맨 위(`#warn-games`, 옛 `.tip` 교체) · 다크 앰버 카드 + #FFD43B 2px 테두리·7px 왼쪽 바 + ⚠ 아이콘 · 제목 #FFD43B 17px/800 · 본문 #F5F7F8(핵심 #C8FF2E) · iPhone/Android 1줄 팁 · i18n `warn.*` 5키 · `i18n.js?v=1040` · Pretendard 서브셋 재생성(503→593자) · 검증 232/1008/144 · AA 실패 0(135 타깃).
- **v10.3** — 게임 링크 3종 Vercel → Cloudflare Workers Static Assets 로 교체(`abyss-web` · `overcast-bass` · `breakwater-cargo` `.misterjogun.workers.dev`) · `games.js?v=1030` 캐시 무력화 · 디자인·문구·i18n·Tallywire·GA4 그대로 · 검증 218/1008/144 · AA 실패 0.
- **v10.2** — 홈 01 GAMES 2×2 타일 숫자 배지(01/02/03/04) → 다국어 장르 태그 알약 `선상 지깅` · `배스 낚시` · `방파제 원투`(EN `Jigging` · `Bass` · `Breakwater` · JP `ジギング` · `バス釣り` · `防波堤`) · COMING SOON 타일 `04` 제거 · `i18n.js?v=1020` · 검증 218/1008/144 · AA 실패 0.
- **v10.1** — 방문자 수 ↔ 언어 스위처 자리 교체: 방문자 수는 헤더 우측 `▶ VOICE` 옆 작은 1줄 알약 `● 2,831`(6px 라임 점 · 숫자만 12.5px/700 · 다국어 aria-label/title `visits.aria` · i18n.js `?v=1010`) · `KR | EN | JP` 스위처는 홈 히어로 패널 최상단 중앙 + 하위 뷰 상단 중앙 · Tallywire 호출 로직 그대로.
- **v10.0** — 방문자 뱃지 푸터 → 홈 히어로 패널 최상단 중앙 이동 · 확대(라임 헤어라인 · 맥박 점 · 숫자 18px/17px) · 푸터 중복 제거 · KR/EN/JP 기존 문구 그대로.
- **v9.9.1** — 아이폰 사파리 미리보기 영상 재생 수정(캐시 무력화 `games.js?v=991` · `i18n.js?v=991` · mp4 `?v=991` · iOS WebKit 속성+프로퍼티 확정 · `load()` 뒤 즉시+이벤트별 `play()` 재시도 · `#games` 활성 시 `preload=auto` · 첫 터치/스크롤/`pageshow`/`visibilitychange`/`focus` 재시도 · `img z-index:0` / `video z-index:1` · `no-preference` 명시 규칙) · 검증 `dev/verify_v99_video.py`(차단→해제 시뮬레이션 포함 144건).
- **v9.9** — `#games` ABYSS · OVERCAST 피처 카드에 무음 자동 반복 미리보기 영상(`assets/video/abyss-preview.mp4` 5.96초 1.63MB · `overcast-preview.mp4` 6.79초 1.09MB · 960×600 24fps H.264 faststart) · 홈 랜딩은 정적 썸네일 유지(영상 다운로드 0) · reduced-motion 대응 · 검증 `dev/verify_v99_video.py`.
- **v9.8** — KR/EN/JP 언어 전환(`i18n.js` · 헤더 `KR | EN | JP` 스위처 · 자동 감지 · `?lang=` · `localStorage` `jogun_lang`) · Noto Sans JP(ja 전용) · 4개 뷰 전체 번역 · 검증 `dev/verify_v98_i18n.py`.
- **v9.7** — 홈 `01 GAMES` 2×2 그리드 03번 = **BREAKWATER CARGO**(`https://breakwater-cargo.vercel.app/` · 새 창 · GA `home-grid-breakwater` · `thumbs/breakwater-cargo.webp` 960×600 · 04 `COMING SOON` 유지) · `#games` **낚시 게임 3종**(ABYSS G·01 → OVERCAST G·02 → BREAKWATER CARGO G·03) · 홈 01·02·03 버튼 모두 `.pill--lime` 통일 · 문구·메타·OG `3종` · Pretendard 서브셋 재생성.
- **v9.6** — 홈 `01 GAMES` 2×2 그리드(ABYSS 01 · OVERCAST 02 · COMING SOON 03/04, gap 12/10px) · `게임 보러가기 ↗` 형광 라임 #C8FF2E 2px 테두리 + 글로우 + 17px/700 라임 글씨 CTA(`.pill--lime`, 모바일 16px 전폭).
- **v9.5.1** — 히어로 배경 곡선 스트라이프 제거(민무늬 `#181B1F`) · 히어로 로고 프레임리스(`jogun-logo-hero.webp`, 사각 배경/테두리/그림자 제거) · 로고 주변 여백 확대.
- **v9.5** — 색을 **딥 차콜 × 형광 라임**으로 전면 교체(캔버스 `#101214` · 패널 `#181B1F` · 카드 `#1E2228` · 라임 `#C8FF2E`, `theme-color #101214`, 인물 스포트라이트 타일 · 상품 흰 타일). 같은 배포에서 게임 목록을 **낚시 게임 2종**(`ABYSS` G·01 + `OVERCAST` G·02)으로 정리하고 `AR STRIKE` · `펜싱` · `양몰이 울타리` 를 내림(`games.js` 주석 보관). `#games` 는 피처 2장(이미지 좌/우 반전) 쇼케이스, 홈·`#games` 문구 `무료 웹 낚시 게임.` · `바다와 민물 낚시 게임 2종`, 메타·OG·OG 이미지·Pretendard 서브셋 갱신.
- **v9.4** — `OVERCAST`(흐린 날 저수지 3D 배스 낚시 · `https://overcast-bass.vercel.app/`)를 ABYSS 바로 뒤 2번 카드로 추가(게임 5종). 피처 아래 카드를 3열 → **2×2 그리드**(`.cards4`)로 바꿔 고아 카드 제거, 홈·`#games` 문구 `총 5종`·OG/메타 갱신, Pretendard 서브셋에 새 글자 반영.
- **v9.1** — 새 메탈 로고(`IMG_6254` · JOGUN 실버 + STUDIO 네온 라임)로 히어로·헤더 배지(`jogun-logo-v2.png`), 파비콘 3종(`?v=2`), OG 썸네일 교체. 그 외 v9 구성 그대로.
- **v8.1** — 공식 메탈 엠블럼 로고(`jogun-logo-mark.png`)·파비콘 3종 적용.
- **v8 LIGHT CINEMA** — v7 풀스크린 시네마(어두운 톤)를 오프화이트 `#F6F8FB` 라이트 톤으로 전환, 역할 표기 `아이롱펌 강사` 통일, EDUCATION 인물 사진 단독.
- **v7 FULLSCREEN CINEMA** — ABYSS 풀블리드 히어로 · EDUCATION 2×2 · SALON APPS 3 · GAMES 4(ABYSS 메인) · SELECT 5종 · 푸터 방문자 수.
- **v3~v4** — EDUCATION·SALON APPS·GAMES·SELECT 4축 허브, 리틀리 링크 제거, GA `GTM-P8JQVBX9`·Tallywire 방문자 수 연결.
