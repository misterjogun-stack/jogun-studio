/* ═══════════════════════════════════════════════════════════════════════════
   JOGUN STUDIO · 데이터 파일 (사람이 고치는 곳)
   ─ 이 파일만 고치면 index.html 을 다시 빌드하지 않아도 목록·탭·링크가 바뀝니다.
   ─ GAZU 에디토리얼 리뉴얼(v2 · 2026-12-23) 기준 데이터 구조.

   1) JOGUN_CATS — 헤더 필터 탭(ALL / GAMES / SALON APPS).
      새 분류는 여기에 한 줄만 추가하세요. 예) { id: 'education', label: 'EDUCATION' }
   2) GAMES — 카드 목록. (새 게임을 올리려면 여기에 한 항목만 추가)
      · id      : 고유 ID (영문 소문자·하이픈)
      · title   : 카드 제목
      · cat     : JOGUN_CATS 의 id  ('games' | 'salon')
      · tag     : 카드 위 작은 영문 라벨 (예: 'AR SHOOTER')
      · desc    : 카드 아래 한 줄 부제 (짧게)
      · thumb   : 카드 이미지 (4:3 프레임에 꽉 채워 잘림 · 960×600 권장)
      · url     : https://…  → 새 창에서 열림 / ./games/… → 이 사이트에 포함된 게임
      · source  : 'local' | 'external'  (external = 새 창에서 열리는 외부 앱)
   3) JOGUN_STRIP — 블랙 3단 카테고리 스트립.
      action: 'filter' → target 분류로 그리드 필터 / 'card' → target 게임 ID 카드로 이동
      tone  : 포인트 컬러 — 'games'(일렉트릭 블루) | 'salon'(테라코타) | 'featured'(앰버)
   4) JOGUN_VOICE — 헤더 ▶ VOICE 버튼이 재생하는 JOGUN 목소리 인사.
      파일이 없어도 페이지는 깨지지 않습니다(버튼이 조용히 '준비 중' 상태가 됨).
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_CATS = [
  { id: 'all',   label: 'ALL' },
  { id: 'games', label: 'GAMES' },
  { id: 'salon', label: 'SALON APPS' }
];

window.JOGUN_CONTACT = {
  instagram: 'https://www.instagram.com/soowan_jg/',
  instaHandle: '@soowan_jg',
  littly: 'https://litt.ly/jogun',
  littlyLabel: 'litt.ly/jogun'
};

window.JOGUN_VOICE = {
  src: './assets/jogun-voice-intro.mp3',
  text: '조군 스튜디오에 오신 걸 환영합니다. 재미있게 놀다 가세요.'
};

window.JOGUN_STRIP = [
  { title: 'GAMES',      desc: '웹 & AR 게임 4종',        tone: 'games',    actionLabel: 'EXPLORE', action: 'filter', target: 'games',      thumb: './assets/strip-games.webp',    alt: '2D 펜싱 게임 화면' },
  { title: 'SALON APPS', desc: '1인 미용실 도구 3종',      tone: 'salon',    actionLabel: 'EXPLORE', action: 'filter', target: 'salon',      thumb: './assets/strip-salon.webp',    alt: 'Mix lab 염색약 배합 계산기 화면' },
  { title: 'FEATURED',   desc: 'AR STRIKE · 바다 손맛',    tone: 'featured', actionLabel: 'PLAY',    action: 'card',   target: 'ar-strike',  thumb: './assets/strip-featured.webp', alt: 'AR STRIKE 게임 화면' }
];

window.GAMES = [
  /* ── GAMES · 웹 & AR 게임 4종 ── */
  {
    id: 'ar-strike',
    title: 'AR STRIKE',
    cat: 'games',
    tag: 'AR SHOOTER',
    desc: '카메라로 내 방을 겨냥하는 AR 슈터',
    thumb: './thumbs/ar-strike.webp',
    url: './games/ar-strike.html',                // AR STRIKE 보호 빌드 (도메인 잠금: misterjogun-stack.github.io 허용)
    source: 'local'
  },
  {
    id: 'sonmat',
    title: '바다 손맛',
    cat: 'games',
    tag: 'FISHING SIM',
    desc: '한국 선상낚시 시뮬레이터',
    thumb: './thumbs/sonmat.webp',
    url: 'https://sonmat-sea-fishing.vercel.app',   // Vercel 프로덕션 빌드 (PWA 포함)
    source: 'external'
  },
  {
    id: 'fencing',
    title: '펜싱',
    cat: 'games',
    tag: '2D DUEL',
    desc: '타이밍 심리전의 2D 펜싱',
    thumb: './thumbs/fencing.webp',
    url: './games/fencing.html',
    source: 'local'
  },
  {
    id: 'sheep-fence',
    title: '양몰이 울타리',
    cat: 'games',
    tag: '3D ARCADE',
    desc: '양들을 집으로 몰아넣는 3D 목장 게임',
    thumb: './thumbs/sheep-fence.webp',
    url: './games/sheep-fence/',      // 목장 게임 번들 (index.html + game.js + 사운드)
    source: 'local'
  },

  /* ── SALON APPS · 1인 미용실 도구 3종 · 새 창에서 열림 ── */
  {
    id: 'mixlab',
    title: 'Mix lab',
    cat: 'salon',
    tag: 'DYE CALCULATOR',
    desc: '염색약 배합을 계산하는 레시피 도구',
    thumb: './thumbs/mixlab.webp',
    url: 'https://dye-calc.vercel.app/',
    source: 'external'
  },
  {
    id: 'zerobalance',
    title: 'ZeroBalance',
    cat: 'salon',
    tag: 'SALON FINANCE',
    desc: '1인 미용실 매출·급여·세금 마감',
    thumb: './thumbs/zerobalance.webp',
    url: 'https://zerobalance-salon.vercel.app/app/',
    source: 'external'
  },
  {
    id: 'zerocount',
    title: 'ZEROCOUNT',
    cat: 'salon',
    tag: 'STOCK COUNT',
    desc: '바코드로 세는 약장 재고조사·발주',
    thumb: './thumbs/zerocount.webp',
    url: 'https://zerocount.vercel.app/app/',
    source: 'external'
  }
];
