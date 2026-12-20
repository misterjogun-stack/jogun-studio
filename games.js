/* ═══════════════════════════════════════════════════════════════════════════
   JOGUN STUDIO · 데이터 파일 (사람이 고치는 곳)
   ─ 이 파일만 고치면 index.html 을 다시 빌드하지 않아도 목록·탭·링크가 바뀝니다.

   1) JOGUN_CATS — 상단 탭. 새 분류를 붙일 때 여기에 한 줄만 추가하세요.
      예) { id: 'curation', label: '제품·큐레이션' },  { id: 'beauty', label: '미용·도구' }
      탭 개수·게임 수 표시는 자동으로 계산됩니다.
   2) GAMES — 카드 목록.
      · cat       : JOGUN_CATS 의 id
      · url       : https://…  → 새 탭에서 열림 / ./games/… → 이 사이트에 포함된 게임
      · thumb     : 카드 이미지(16:10) / wide: 대표작 큰 카드용 가로 이미지(선택)
      · tags      : 카드에 표시할 짧은 태그 배열
      · source    : 'live' | 'local'  (카드 오른쪽 표시)
      · featured  : true → 맨 위 대표작 하이라이트 카드
      · badge     : 'NEW' 같은 짧은 배지(선택)
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_CATS = [
  { id: 'all',  label: '전체' },
  { id: 'ar',   label: 'AR 게임' },
  { id: 'mini', label: '미니게임' },
  { id: 'sim',  label: '시뮬레이션' }
  /* ↑ 나중에 붙일 탭 예시
  ,{ id: 'curation', label: '제품·큐레이션' }
  ,{ id: 'beauty',   label: '미용·도구' }
  */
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
  {
    id: 'ar-strike',
    title: 'AR STRIKE',
    cat: 'ar',
    desc: '카메라로 비춘 내 방에서 사람과 표적을 겨냥하는 AR 슈터. 3웨이브 개인전, 1:1 코드 대결, 2인 협동 보스전까지.',
    tags: ['AR', '실시간 1:1', '협동 보스전'],
    thumb: './thumbs/ar-strike.webp',
    wide: './thumbs/ar-strike-wide.webp',
    url: './games/ar-strike.html',                // AR STRIKE 보호 빌드 (도메인 잠금: misterjogun-stack.github.io 허용)
    source: 'local',
    featured: true
  },
  {
    id: 'sonmat',
    title: '바다 손맛',
    cat: 'sim',
    desc: '한국 선상낚시 시뮬레이터. 갈치·쭈꾸미·참돔·우럭 등 23종을 노려 8개 포인트에서 채비를 던지고, 입질을 읽어 챔질한 뒤 릴과 드랙으로 끌어올려요.',
    tags: ['시뮬레이터', '3D 낚시', '어종 23종'],
    thumb: './thumbs/sonmat.webp',
    url: './games/sonmat/',          // Vite 프로덕션 빌드 (PWA 포함)
    source: 'local',
    badge: 'NEW'
  },
  {
    id: 'ar-drive',
    title: 'AR DRIVE',
    cat: 'ar',
    desc: '거실 바닥을 인식해 달리는 AR 주행. 슈퍼카부터 헬기·드론까지 7가지 기체, 주차 미션과 1:1 범퍼카.',
    tags: ['AR', '7가지 기체', '1:1 범퍼카'],
    thumb: './thumbs/ar-drive.webp',
    url: './games/ar-drive.html',
    source: 'local'
  },
  {
    id: 'ar-mini-jump',
    title: 'AR 미니 점프',
    cat: 'ar',
    desc: '책상·소파 윗선을 발판으로 읽는 AR 점프 게임. 우파루파·닌자 고양이 등 4종 캐릭터로 별과 코인을 모아요.',
    tags: ['AR', '발판 인식', '4종 캐릭터'],
    thumb: './thumbs/ar-mini-jump.webp',
    url: './games/ar-mini-jump.html',
    source: 'local'
  },
  {
    id: 'ar-zombie-shooter',
    title: 'AR 좀비 슈터 v7',
    cat: 'ar',
    desc: '바닥에서 다가오는 미니어처 좀비를 쏘는 거실 AR 슈터. 자유 이동 조이스틱, 힙캐리 총기, 저격 스코프까지.',
    tags: ['AR', '웨이브 서바이벌', '저격 스코프'],
    thumb: './thumbs/ar-zombie-shooter.webp',
    url: './games/ar-zombie-shooter.html',
    source: 'local'
  },
  {
    id: 'axolotl-sled',
    title: '우파루파 3D 눈썰매',
    cat: 'mini',
    desc: '우파루파가 원목 눈썰매를 타고 설산·얼음 터널·산장 마을·오로라를 달리는 3D 눈썰매. 360도 공중 트릭과 터보 피버.',
    tags: ['3D', '4개 맵', '터보 피버'],
    thumb: './thumbs/axolotl-sled.webp',
    url: './games/axolotl-sled.html',             // 로컬 사본 (기존 ship.page 주소는 만료)
    source: 'local'
  },
  {
    id: 'jogun-run',
    title: '조군 러닝',
    cat: 'mini',
    desc: '조군 얼굴 그대로 달리는 러닝 게임. □ 전력질주, △ 정지, ✕ 두 번 파워 업 — 플레이스테이션 버튼으로 조종해요.',
    tags: ['PS 버튼 조종', '3가지 테마', '러닝'],
    thumb: './thumbs/jogun-run.webp',
    url: './games/jogun-run.html',                // 로컬 사본 (기존 ship.page 주소는 만료)
    source: 'local'
  },
  {
    id: 'fencing',
    title: '펜싱',
    cat: 'mini',
    desc: '올림픽 피스트와 전자 심판기로 즐기는 2D 펜싱. 타이밍 심리전, 결정타 슬로모션, 사브르·연승 모드.',
    tags: ['2D', '심리전', '사브르'],
    thumb: './thumbs/fencing.webp',
    url: './games/fencing.html',                  // 로컬 사본 (기존 ship.page 주소는 만료)
    source: 'local'
  }
];
