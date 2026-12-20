/* ═══════════════════════════════════════════════════════════════════════════
   JOGUN STUDIO · 데이터 파일 (사람이 고치는 곳)
   ─ 이 파일만 고치면 index.html 을 다시 빌드하지 않아도 목록·탭·링크가 바뀝니다.

   1) JOGUN_CATS — 상단 필터. 새 분류를 붙일 때 여기에 한 줄만 추가하세요.
      예) { id: 'curation', label: '제품·큐레이션' },  { id: 'beauty', label: '미용·도구' }
      탭 개수·프로젝트 수 표시는 자동으로 계산됩니다.
   2) GAMES — 카드 목록.
      · cat       : JOGUN_CATS 의 id
      · url       : https://…  → 새 창에서 열림 / ./games/… → 이 사이트에 포함된 게임
      · thumb     : 카드 이미지(16:10) / wide: (선택) 가로 이미지
      · desc      : 카드 아래 한 줄 부제 (짧게)
      · source    : 'local' | 'external'  (external = 새 창에서 열리는 외부 앱)
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_CATS = [
  { id: 'all',   label: '전체' },
  { id: 'ar',    label: 'AR' },
  { id: 'mini',  label: '미니게임' },
  { id: 'sim',   label: '시뮬레이션' },
  { id: 'salon', label: '살롱 앱' }
];

window.JOGUN_CONTACT = {
  instagram: 'https://www.instagram.com/soowan_jg/',
  instaHandle: '@soowan_jg',
  dm: 'https://ig.me/m/soowan_jg',
  // 공개 문의 메일 (주소가 소스에 통째로 보이지 않게 조각으로 둡니다)
  emailUser: 'misterjogun',
  emailDomain: 'gmail.com'
};

window.GAMES = [
  /* ── AR 게임 (4) ── */
  {
    id: 'ar-strike',
    title: 'AR STRIKE',
    cat: 'ar',
    desc: '카메라로 내 방을 겨냥하는 AR 슈터',
    thumb: './thumbs/ar-strike.webp',
    wide: './thumbs/ar-strike-wide.webp',
    url: './games/ar-strike.html',                // AR STRIKE 보호 빌드 (도메인 잠금: misterjogun-stack.github.io 허용)
    source: 'local'
  },
  {
    id: 'ar-drive',
    title: 'AR DRIVE',
    cat: 'ar',
    desc: '거실 바닥을 달리는 AR 주행',
    thumb: './thumbs/ar-drive.webp',
    url: './games/ar-drive.html',
    source: 'local'
  },
  {
    id: 'ar-mini-jump',
    title: 'AR 미니 점프',
    cat: 'ar',
    desc: '책상·소파를 발판으로 쓰는 AR 점프',
    thumb: './thumbs/ar-mini-jump.webp',
    url: './games/ar-mini-jump.html',
    source: 'local'
  },
  {
    id: 'ar-zombie-shooter',
    title: 'AR 좀비 슈터 v7',
    cat: 'ar',
    desc: '다가오는 좀비를 쏘는 거실 AR 슈터',
    thumb: './thumbs/ar-zombie-shooter.webp',
    url: './games/ar-zombie-shooter.html',
    source: 'local'
  },

  /* ── 시뮬레이션 (1) ── */
  {
    id: 'sonmat',
    title: '바다 손맛',
    cat: 'sim',
    desc: '한국 선상낚시 시뮬레이터',
    thumb: './thumbs/sonmat.webp',
    url: './games/sonmat/',          // Vite 프로덕션 빌드 (PWA 포함)
    source: 'local'
  },

  /* ── 미니게임 (4) ── */
  {
    id: 'axolotl-sled',
    title: '우파루파 3D 눈썰매',
    cat: 'mini',
    desc: '우파루파가 타는 설산 3D 눈썰매',
    thumb: './thumbs/axolotl-sled.webp',
    url: './games/axolotl-sled.html',
    source: 'local'
  },
  {
    id: 'jogun-run',
    title: '조군 러닝',
    cat: 'mini',
    desc: '조군 얼굴로 달리는 PS 버튼 러닝',
    thumb: './thumbs/jogun-run.webp',
    url: './games/jogun-run.html',
    source: 'local'
  },
  {
    id: 'fencing',
    title: '펜싱',
    cat: 'mini',
    desc: '타이밍 심리전의 2D 펜싱',
    thumb: './thumbs/fencing.webp',
    url: './games/fencing.html',
    source: 'local'
  },
  {
    id: 'sheep-fence',
    title: '양몰이 울타리',
    cat: 'mini',
    desc: '양들을 집으로 몰아넣는 3D 목장 게임',
    thumb: './thumbs/sheep-fence.webp',
    url: './games/sheep-fence/',      // 목장 게임 번들 (index.html + game.js + 사운드)
    source: 'local'
  },

  /* ── 살롱 앱 (4) · 새 창에서 열림 ── */
  {
    id: 'mixlab',
    title: 'Mix lab',
    cat: 'salon',
    desc: '염색약 배합을 계산하는 레시피 도구',
    thumb: './thumbs/mixlab.webp',
    url: 'https://dye-calc.vercel.app/',
    source: 'external'
  },
  {
    id: 'filo',
    title: 'FILO (구 ZEROCOUNT)',
    cat: 'salon',
    desc: '구 ZEROCOUNT · 옛 주소의 약장 재고 앱',
    thumb: './thumbs/filo.webp',
    url: 'https://filo-salon-system.vercel.app/',
    source: 'external'
  },
  {
    id: 'zerobalance',
    title: 'ZeroBalance',
    cat: 'salon',
    desc: '1인 미용실 매출·급여·세금 마감',
    thumb: './thumbs/zerobalance.webp',
    url: 'https://zerobalance-salon.vercel.app/app/',
    source: 'external'
  },
  {
    id: 'zerocount',
    title: 'ZEROCOUNT',
    cat: 'salon',
    desc: '바코드로 세는 약장 재고조사·발주',
    thumb: './thumbs/zerocount.webp',
    url: 'https://zerocount.vercel.app/app/',
    source: 'external'
  }
];
