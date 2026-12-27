/* ═══════════════════════════════════════════════════════════════════════════
   JOGUN STUDIO · 데이터 파일 (사람이 고치는 곳)
   ─ 이 파일만 고치면 index.html 을 다시 빌드하지 않아도 목록·문구·링크가 바뀝니다.
   ─ v9 투톤 게이트웨이(2026-12-24) 기준 데이터 구조.
      화면은 해시 라우터로 나뉩니다: #home(게이트웨이) · #games · #beauty · #select

   1) JOGUN_CONTACT — 인스타그램 핸들·주소.
   2) JOGUN_VOICE — 헤더 ▶ VOICE 버튼이 재생하는 JOGUN 목소리 인사.
      파일이 없어도 페이지는 깨지지 않습니다(버튼이 조용히 '준비 중' 상태가 됨).
   3) JOGUN_EDU — 01 EDUCATION 섹션(4과정 2×2 카드 · 준비물/비용 · CTA 3개).
   4) GAMES — 카드 목록. (새 게임을 올리려면 여기에 한 항목만 추가)
      · id      : 고유 ID (영문 소문자·하이픈)
      · title   : 카드 제목
      · cat     : 'games' | 'salon'   (games = #games 뷰 / salon = #beauty 뷰의 02 SALON APPS)
      · tag     : 카드 위 작은 영문 라벨 (예: 'AR SHOOTER')
      · desc    : 카드 아래 한 줄 부제 (짧게)
      · thumb   : 카드 이미지 (16:10 권장 · 960×600)
      · preview : (선택) #games 피처 카드에서 자동 재생되는 루프 미리보기 영상 (960×600 · H.264 · 무음 · 6~7초 · ~1.5MB 이하)
      · url     : https://…  → 새 창에서 열림 / ./games/… → 이 사이트에 포함된 게임
      · source  : 'local' | 'external'  (external = 새 창에서 열리는 외부 앱)
      · GAMES 의 games 항목이 #games 뷰의 피처 카드(.feat)가 됩니다.
        첫 번째 = G·01 (ABYSS · 이미지 왼쪽) · 두 번째 = G·02 (OVERCAST · 이미지 오른쪽 반전) · 세 번째 = G·03 (BREAKWATER CARGO · 이미지 왼쪽) 순으로 번갈아 이어집니다.
   5) JOGUN_SELECT — #select 뷰의 JOGUN SELECT(직접 써보고 추천하는 제휴 아이템 5종 · 고지 문구).
      · img     : 카드 상품 사진 (정사각 480×480 · ./assets/select-01~05)
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_CONTACT = {
  instagram: 'https://www.instagram.com/soowan_jg/',
  instaHandle: '@soowan_jg'
};

window.JOGUN_VOICE = {
  src: './assets/jogun-voice-intro.mp3',
  text: '조군 스튜디오에 오신 걸 환영합니다. 재미있게 놀다 가세요.'
};

/* ── 01 EDUCATION · 아이롱펌 교육 4과정 (JOGUN · IRON PERM ARCHIVE) ── */
window.JOGUN_EDU = {
  eyebrow: 'IRON PERM ARCHIVE',
  title: 'EDUCATION',
  tagline: '정석을 이해하고, 경험으로 뒤집는다.',
  lead: '같은 약제, 같은 아이롱, 같은 기술. 결과의 차이는 \'원리를 이해했는가\'에 있습니다. 아이롱펌 강사 JOGUN의 4과정 아카이브.',
  courses: [
    { code: 'BASIC',   title: '베이직 교육',             desc: '아이롱기 이론 + 기본 테크닉',              note: 'PDF 자료 제공' },
    { code: 'MASTER',  title: '마스터클래스 (3회)',        desc: '진단부터 마무리까지',                     note: '숏트 스타일 커트 1작품 포함' },
    { code: 'PRIVATE', title: '1:1 개인레슨 (1~2회)',      desc: '1:1 또는 2:1 협의 가능',                  note: '숏트 스타일 커트 1작품 포함' },
    { code: 'REVIEW',  title: '재교육 과정 (1회)',         desc: '예전에 배우신 분들을 위한 맞춤 복습',        note: '맞춤 복습' }
  ],
  prep: '가발 1개 · 아이롱기 · 삼각대 · 꼬리빗 · 핀셋',
  cost: '문의 시 안내',
  ctas: [
    { id: 'edu-apply', label: '클래스 신청하기', href: 'https://ironperm.netlify.app/',                         kind: 'primary' },
    { id: 'edu-dm',    label: '@soowan_jg 로 문의', href: 'https://www.instagram.com/soowan_jg/',            kind: 'dark' },
    { id: 'edu-post',  label: '교육 안내 보기',     href: 'https://www.instagram.com/p/DbVBSSnEqqv/',        kind: 'line' }
  ]
};

/* ── 04 JOGUN SELECT · 직접 써보고 추천하는 아이템 5종 (제휴 링크) ── */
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
  /* ── 03 GAMES · 낚시 게임 3종 — ABYSS(3D 선상 지깅) + OVERCAST(3D 배스 낚시) + BREAKWATER CARGO(방파제 카고 원투낚시) ──
     · 첫 번째가 메인 피처(G·01 · 이미지 왼쪽)로, 그다음이 그 아래 반전 피처(G·02 · 이미지 오른쪽), G·03(이미지 왼쪽)으로 이어집니다.
     · v9.5(2026-12-24) 사용자 요청으로 AR STRIKE · 펜싱 · 양몰이 울타리는 목록에서 내렸습니다.
       되살리려면 아래 «내림» 주석 블록을 풀어 여기에 넣으면 됩니다(게임 번들·썸네일은 저장소에 그대로 있음). */
  {
    id: 'abyss',
    title: 'ABYSS',
    cat: 'games',
    tag: '3D JIGGING',
    desc: '수심·메탈지그·저킹 손맛의 3D 선상 지깅',
    thumb: './thumbs/abyss-v2.webp',
    preview: './assets/video/abyss-preview.mp4',
    url: 'https://abyss-web.misterjogun.workers.dev/',
    source: 'external'
  },
  {
    id: 'overcast',
    title: 'OVERCAST',
    cat: 'games',
    tag: '3D BASS FISHING',
    desc: '흐린 날 저수지, 진짜 같은 배스 낚시',
    thumb: './thumbs/overcast.webp',
    preview: './assets/video/overcast-preview.mp4',
    url: 'https://overcast-bass.misterjogun.workers.dev/',
    source: 'external'
  },
  {
    id: 'breakwater-cargo',
    title: 'BREAKWATER CARGO',
    cat: 'games',
    tag: '3D SURF CASTING',
    desc: '방파제에서 카고채비로 감성돔을 노리는 3D 원투낚시',
    thumb: './thumbs/breakwater-cargo.webp',
    url: 'https://breakwater-cargo.misterjogun.workers.dev/',
    source: 'external'
  },

  /* ── 내림 (v9.5 · 2026-12-24) — 되살릴 때 이 주석을 풀고 위 게임 목록에 넣으세요 ──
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
  */

  /* ── 02 SALON APPS · 1인 미용실 도구 3종 · 새 창에서 열림 ── */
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
