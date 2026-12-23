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
      action: 'filter' → target 분류로 그리드 필터 / 'card' → target 게임 ID 카드로 이동 / 'scroll' → target 섹션(#id)으로 스크롤
      tone  : 포인트 컬러 — 'games'(일렉트릭 블루) | 'salon'(테라코타) | 'edu'(딥 앰버/골드)
   4) JOGUN_VOICE — 헤더 ▶ VOICE 버튼이 재생하는 JOGUN 목소리 인사.
      파일이 없어도 페이지는 깨지지 않습니다(버튼이 조용히 '준비 중' 상태가 됨).
   5) JOGUN_EDU — EDUCATION 섹션(4과정 카드 · 준비물/비용 · CTA 버튼).
   6) JOGUN_SELECT — JOGUN SELECT 섹션(직접 써보고 추천하는 제휴 아이템 5종 · 고지 문구).
      · img     : 카드 상품 사진 (정사각 480×480 WebP · ./assets/select-01~05.webp)
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_CATS = [
  { id: 'all',   label: 'ALL' },
  { id: 'games', label: 'GAMES' },
  { id: 'salon', label: 'SALON APPS' }
];

window.JOGUN_CONTACT = {
  instagram: 'https://www.instagram.com/soowan_jg/',
  instaHandle: '@soowan_jg'
};

window.JOGUN_VOICE = {
  src: './assets/jogun-voice-intro.mp3',
  text: '조군 스튜디오에 오신 걸 환영합니다. 재미있게 놀다 가세요.'
};

window.JOGUN_STRIP = [
  { title: 'EDUCATION',  desc: '아이롱펌 교육 · 4과정',    tone: 'edu',      actionLabel: 'EXPLORE', action: 'scroll', target: 'education',  thumb: './assets/strip-education.jpg', alt: 'JOGUN 아이롱펌 시술 장면' },
  { title: 'SALON APPS', desc: '1인 미용실 도구 3종',      tone: 'salon',    actionLabel: 'EXPLORE', action: 'filter', target: 'salon',      thumb: './assets/strip-salon.webp',    alt: 'Mix lab 염색약 배합 계산기 화면' },
  { title: 'GAMES',      desc: '웹 & AR 게임 4종',        tone: 'games',    actionLabel: 'EXPLORE', action: 'filter', target: 'games',      thumb: './assets/strip-games.webp',    alt: '2D 펜싱 게임 화면' }
];

/* ── EDUCATION · 아이롱펌 교육 4과정 (JO GUN · IRON PERM ARCHIVE) ── */
window.JOGUN_EDU = {
  eyebrow: 'IRON PERM ARCHIVE',
  title: 'EDUCATION',
  tagline: '정석을 이해하고, 경험으로 뒤집는다.',
  lead: '같은 약제, 같은 아이롱, 같은 기술. 결과의 차이는 \'원리를 이해했는가\'에 있습니다.',
  courses: [
    { code: 'BASIC',   title: '베이직 교육',             desc: '아이롱기 이론 + 기본 테크닉',              note: 'PDF 자료 제공' },
    { code: 'MASTER',  title: '마스터클래스 (3회)',        desc: '진단부터 마무리까지,',                     note: '숏트 스타일 커트 1작품 포함' },
    { code: 'PRIVATE', title: '1:1 개인레슨 (1~2회)',      desc: '1:1 또는 2:1 협의 가능,',                  note: '숏트 스타일 커트 1작품 포함' },
    { code: 'REVIEW',  title: '재교육 과정 (1회)',         desc: '예전에 배우신 분들을 위한 맞춤 복습',        note: '' }
  ],
  prep: '가발 1개 · 아이롱기 · 삼각대 · 꼬리빗 · 핀셋',
  cost: '문의 시 안내',
  ctas: [
    { id: 'edu-apply', label: '클래스 신청하기', href: 'https://ironperm.netlify.app/',                         kind: 'primary' },
    { id: 'edu-dm',    label: '@soowan_jg 로 문의', href: 'https://www.instagram.com/soowan_jg/',            kind: 'dark' },
    { id: 'edu-post',  label: '교육 안내 보기',     href: 'https://www.instagram.com/p/DbVBSSnEqqv/',        kind: 'line' }
  ]
};

/* ── JOGUN SELECT · 직접 써보고 추천하는 아이템 5종 (제휴 링크) ── */
window.JOGUN_SELECT = {
  eyebrow: 'JOGUN SELECT',
  title: '직접 써보고 추천하는 아이템',
  countLabel: '5 PICKS',
  disclaimer: '이 섹션의 일부 링크는 제휴 링크로, 구매 시 소정의 수수료를 받을 수 있습니다.',
  items: [
    { id: 'u-clip',  tag: 'HAIR TOOL',     title: '열펌용 U자형 절연 클립 10개입',   img: './assets/select-01.webp', url: 'https://s.click.aliexpress.com/e/_c4Wdmrt3' },
    { id: 's862ml',  tag: 'FISHING',       title: '블루인쇼어 루어 낚싯대 S862ML',   img: './assets/select-02.webp', url: 'https://s.click.aliexpress.com/e/_c3ogx2r7' },
    { id: 'root',    tag: 'HAIR TOOL',     title: '뿌리직펌 · 옆머리 프레스 집게',    img: './assets/select-03.jpg', url: 'https://s.click.aliexpress.com/e/_c3T0sWD4' },
    { id: 'paper',   tag: 'HAIR TOOL',     title: '다운펌 / 열펌 페이퍼',           img: './assets/select-04.webp', url: 'https://s.click.aliexpress.com/e/_c3Ntzskp' },
    { id: 'mount',   tag: 'PHONE MOUNT',   title: '마그네틱 넥 마운트 (스마트폰 거치)', img: './assets/select-05.webp', url: 'https://s.click.aliexpress.com/e/_c2RfWWe5' }
  ]
};

window.GAMES = [
  /* ── GAMES · 웹 & AR 게임 4종 ── */
  {
    id: 'abyss',
    title: 'ABYSS',
    cat: 'games',
    tag: '3D JIGGING',
    desc: '수심·메탈지그·저킹 손맛의 3D 선상 지깅',
    thumb: './thumbs/abyss-v2.webp',
    url: 'https://abyss-jigging.vercel.app/',
    source: 'external'
  },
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
  /* ── 2026-12-23 사용자 요청으로 '바다 손맛' 노출 제외 (ABYSS 로 교체) ──
     ─ 복원하려면 아래 주석을 풀면 됩니다 · 썸네일 thumbs/sonmat.webp · 게임 파일 games/sonmat/ 보존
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
  ── */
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
