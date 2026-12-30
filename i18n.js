/* ═══════════════════════════════════════════════════════════════════════════
   JOGUN STUDIO · 다국어 문구 사전 (i18n) — v9.8 (2026-12-25) · v10.2 홈 게임 타일 장르 태그(home.genre*) · v10.4 홈 화면에 추가 경고 배너(warn.*) · v10.5 중국어 간체(zh) 추가 · v10.6 대만 번체(tw · 繁體中文) 추가
   KR(ko) · EN(en) · JP(ja) · ZH(zh · 简体中文) · TW(tw · 繁體中文 · 台灣用語 — 시스템 중국어 폰트 사용, 외부 웹폰트 요청 없음)

   ─ index.html 의 app 스크립트가 이 사전(window.JOGUN_I18N)을 읽어 화면 문구를 바꿉니다.
   ─ ko 의 평면 키 값은 지금까지의 한국어 화면 문구와 글자 하나까지 같게 유지합니다.
   ─ 게임·교육·살롱 앱·추천템의 원본 데이터는 games.js 에 있고, en·ja 는 아래
     edu / gameDesc / salonDesc / selectTitle 에서 덮어씁니다 (빠진 항목은 games.js 값 사용).
   ─ 문구를 새로 넣을 때는 세 언어에 같은 키를 함께 추가하세요.
   ═══════════════════════════════════════════════════════════════════════════ */
window.JOGUN_I18N = {

  /* ───────────────────────────── 한국어 (기본) ───────────────────────────── */
  ko: {
    'nav.homeAria': 'JOGUN STUDIO 홈',
    'nav.menuAria': '주요 메뉴',
    'nav.games': 'GAMES',
    'nav.beauty': 'BEAUTY & SALON',
    'nav.select': 'SELECT',
    'nav.backHome': '홈으로',

    'lang.aria': '언어',
    'lang.ko': '한국어',
    'lang.en': 'English',
    'lang.ja': '日本語',
    'lang.zh': '중국어(간체)',
    'lang.tw': '중국어(번체)',
    'visits.aria': '누적 {n}명 방문',

    'voice.aria': 'JOGUN 목소리 환영 인사 듣기',
    'voice.title': 'JOGUN 목소리 환영 인사',
    'voice.stop': 'JOGUN 목소리 인사 멈춤',
    'voice.unavailAria': 'JOGUN 목소리 인사 준비 중',
    'voice.pausedAria': 'JOGUN 목소리 인사 이어 듣기',
    'voice.msgPlaying': 'JOGUN 목소리 인사가 재생되고 있습니다.',
    'voice.msgPaused': '음성 인사를 잠시 멈췄습니다.',
    'voice.msgEnded': '음성 인사가 끝났습니다.',
    'voice.msgError': '음성 인사 파일을 찾을 수 없습니다.',

    'home.tagAria': '브랜드 태그',
    'home.h1': '낮엔 머리 자르고,<br><span class="g">밤엔 게임 만듭니다.</span>',
    'home.sub': '한 곳에 모았습니다. 들어오신 링크에 따라 게임은 게임만, 교육과 살롱 앱은 그쪽만 바로 보입니다.',
    'home.cta1': '게임 바로 하기',
    'home.cta2': '교육·살롱 앱 보기',
    'home.emblemAlt': 'JOGUN STUDIO 메탈 로고',

    'home.tileAbyssAria': 'ABYSS — 지금 플레이하기 (새 창에서 열기)',
    'home.tileAbyssAlt': 'ABYSS — 푸른 바다 위 보트와 메탈릭 ABYSS 로고 키아트',
    'home.tileOvercastAria': 'OVERCAST — 지금 플레이하기 (새 창에서 열기)',
    'home.tileOvercastAlt': 'OVERCAST — 흐린 날 저수지와 가을 나무, OVERCAST 로고 키아트',
    'home.tileBreakwaterAria': 'BREAKWATER CARGO — 지금 플레이하기 (새 창에서 열기)',
    'home.tileBreakwaterAlt': 'BREAKWATER CARGO — 노을 진 방파제와 붉은 등대, BREAKWATER CARGO 타이틀 키아트',
    'home.genreAbyss': '선상 지깅',
    'home.genreOvercast': '배스 낚시',
    'home.genreBreakwater': '방파제 원투',
    'home.soon': 'COMING SOON',
    'home.soonAria': 'COMING SOON, 준비 중',

    'home.r1Title': '설치 없이 바로 켜는,<br>무료 웹 낚시 게임.',
    'home.r1Desc': 'ABYSS — 3D 선상 지깅 · OVERCAST — 3D 배스 낚시 · BREAKWATER CARGO — 방파제 감성돔 원투낚시. 낚시 게임 3종, 브라우저에서 바로 플레이, 설치 없음.',
    'home.r1Cta': '게임 보러가기',

    'home.r2Alt': '아이롱펌 강사 JOGUN 흑백 프로필 사진',
    'home.r2Chip': '아이롱펌 강사',
    'home.r2Title': '아이롱펌 교육 4과정,<br>살롱 앱 3종.',
    'home.r2Desc': '아이롱펌 강사 JOGUN — 정석을 이해하고, 경험으로 뒤집는다. 베이직 · 마스터클래스 · 1:1 개인레슨 · 재교육 과정과 Mix lab · ZeroBalance · ZEROCOUNT.',
    'home.r2Cta': '교육·앱 보기',

    'home.r3Alt': '뿌리직펌 · 옆머리 프레스 집게 상품 사진',
    'home.r3Chip': '5 PICKS',
    'home.r3Title': '직접 써보고,<br>추천합니다.',
    'home.r3Desc': '열펌용 U자형 절연 클립 · 블루인쇼어 루어 낚싯대 · 뿌리직펌 옆머리 프레스 집게 · 다운펌 / 열펌 페이퍼 · 마그네틱 넥 마운트 — 직접 써 보고 괜찮았던 것만 5종.',
    'home.r3Cta': '추천템 보기',

    'games.kicker': 'GAMES',
    'games.h1': '설치 없이 바로 켜는,<br><span class="g">무료 웹 낚시 게임.</span>',
    'games.lead': 'ABYSS — 3D 선상 지깅 · OVERCAST — 3D 배스 낚시 · BREAKWATER CARGO — 방파제 감성돔 원투낚시. 낚시 게임 3종, 브라우저에서 바로 플레이, 설치 없음.',
    'warn.aria': '홈 화면에 추가 경고',
    'warn.title': '홈 화면에 추가해서 플레이하세요',
    'warn.body': '인스타·카톡 앱 안에서 그냥 열면 <b class="hswarn-em">잡은 도감·기록이 날아갈 수 있어요!</b> 사파리·크롬으로 열어 <b class="hswarn-key">[홈 화면에 추가]</b>로 저장해 두세요.',
    'warn.tipIos': '⋯/공유 → 홈 화면에 추가',
    'warn.tipAnd': '⋮ → 홈 화면에 추가 / 앱 설치',
    'games.nowPlaying': 'NOW PLAYING',
    'games.playNow': '지금 플레이하기',

    'beauty.kicker': 'BEAUTY & SALON',
    'beauty.h1': '아이롱펌 교육 4과정,<br><span class="g">살롱 앱 3종.</span>',
    'beauty.lead': '아이롱펌 강사 JOGUN — 정석을 이해하고, 경험으로 뒤집는다.',
    'beauty.portraitAlt': '아이롱펌 강사 JOGUN 흑백 프로필 사진',
    'beauty.chip': '아이롱펌 강사',
    'beauty.salonKicker': 'SALON APPS',
    'beauty.salonH': '1인 미용실의 세 가지 도구.',
    'beauty.salonLead': '계산하고, 마감하고, 세는 일. 모두 브라우저에서 무료로.',
    'salon.open': '열기',

    'select.h1': '직접 써보고,<br><span class="g">추천합니다.</span>',
    'select.leadHtml': '열펌용 U자형 절연 클립 · 블루인쇼어 루어 낚싯대 · 뿌리직펌 옆머리 프레스 집게 · 다운펌 / 열펌 페이퍼 · 마그네틱 넥 마운트 — 직접 써 보고 괜찮았던 것만 <span id="sel-count">5 PICKS</span>.',
    'select.count': '5 PICKS',
    'select.view': 'VIEW',
    'select.note': '이 섹션의 일부 링크는 제휴 링크로, 구매 시 소정의 수수료를 받을 수 있습니다.',

    'card.newWindow': '새 창에서 열기',
    'card.screen': '화면',
    'card.productImg': '상품 이미지',

    'foot.collab': '협업·배너 문의',
    'foot.visits': '누적 <b id="visits-n">{n}</b>명 방문'
  },

  /* ───────────────────────────── English ───────────────────────────── */
  en: {
    'nav.homeAria': 'JOGUN STUDIO home',
    'nav.menuAria': 'Main menu',
    'nav.games': 'GAMES',
    'nav.beauty': 'BEAUTY & SALON',
    'nav.select': 'SELECT',
    'nav.backHome': 'Back to home',

    'lang.aria': 'Language',
    'lang.ko': 'Korean',
    'lang.en': 'English',
    'lang.ja': 'Japanese',
    'lang.zh': 'Chinese (Simplified)',
    'lang.tw': 'Chinese (Traditional)',
    'visits.aria': 'Total {n} visits',

    'voice.aria': 'Play JOGUN\'s voice greeting',
    'voice.title': 'JOGUN\'s voice greeting',
    'voice.stop': 'Stop the voice greeting',
    'voice.unavailAria': 'Voice greeting unavailable',
    'voice.pausedAria': 'Resume the voice greeting',
    'voice.msgPlaying': 'Playing JOGUN\'s voice greeting.',
    'voice.msgPaused': 'Voice greeting paused.',
    'voice.msgEnded': 'Voice greeting finished.',
    'voice.msgError': 'Voice greeting file not found.',

    'home.tagAria': 'Brand tags',
    'home.h1': 'Hair by day.<br><span class="g">Games by night.</span>',
    'home.sub': 'Everything in one place. Follow a link for games and you\'ll see only games; follow one for education and salon apps and that\'s all that opens.',
    'home.cta1': 'Play now',
    'home.cta2': 'Education & salon apps',
    'home.emblemAlt': 'JOGUN STUDIO metal emblem',

    'home.tileAbyssAria': 'ABYSS — play now (opens in a new window)',
    'home.tileAbyssAlt': 'ABYSS key art — a boat on a blue sea beneath the metallic ABYSS logo',
    'home.tileOvercastAria': 'OVERCAST — play now (opens in a new window)',
    'home.tileOvercastAlt': 'OVERCAST key art — an overcast reservoir and autumn trees with the OVERCAST logo',
    'home.tileBreakwaterAria': 'BREAKWATER CARGO — play now (opens in a new window)',
    'home.tileBreakwaterAlt': 'BREAKWATER CARGO key art — a breakwater at sunset with a red lighthouse and the BREAKWATER CARGO title',
    'home.genreAbyss': 'Jigging',
    'home.genreOvercast': 'Bass',
    'home.genreBreakwater': 'Breakwater',
    'home.soon': 'COMING SOON',
    'home.soonAria': 'COMING SOON, in preparation',

    'home.r1Title': 'No install needed.<br>Free web fishing games.',
    'home.r1Desc': 'ABYSS — 3D boat jigging · OVERCAST — 3D bass fishing · BREAKWATER CARGO — breakwater black porgy surf casting. Three fishing games, playable right in your browser, no install needed.',
    'home.r1Cta': 'See the games',

    'home.r2Alt': 'JOGUN, iron perm instructor — black-and-white portrait',
    'home.r2Chip': 'Iron perm instructor',
    'home.r2Title': 'Four iron perm courses,<br>three salon apps.',
    'home.r2Desc': 'Iron perm instructor JOGUN — understand the standard, then flip it with experience. Basic · Masterclass · 1:1 private lesson · Refresher, plus Mix lab · ZeroBalance · ZEROCOUNT.',
    'home.r2Cta': 'Education & apps',

    'home.r3Alt': 'Root perm and side-hair press clip — product photo',
    'home.r3Chip': '5 PICKS',
    'home.r3Title': 'Tested by me,<br>recommended by me.',
    'home.r3Desc': 'U-shaped insulated heat-perm clips · Blue Inshore lure rod · Root perm side-hair press clip · Down perm / heat perm papers · Magnetic neck mount — five things I used myself and would happily recommend.',
    'home.r3Cta': 'See the picks',

    'games.kicker': 'GAMES',
    'games.h1': 'No install needed.<br><span class="g">Free web fishing games.</span>',
    'games.lead': 'ABYSS — 3D boat jigging · OVERCAST — 3D bass fishing · BREAKWATER CARGO — breakwater black porgy surf casting. Three fishing games, playable right in your browser, no install needed.',
    'warn.aria': 'Add to Home Screen warning',
    'warn.title': 'Add to Home Screen to save your catch log',
    'warn.body': 'Playing inside Instagram or in-app browsers can <b class="hswarn-em">wipe your fish log &amp; progress.</b> Open in Safari/Chrome and tap <b class="hswarn-key">Add to Home Screen</b>.',
    'warn.tipIos': '⋯/Share → Add to Home Screen',
    'warn.tipAnd': '⋮ → Add to Home Screen / Install app',
    'games.nowPlaying': 'NOW PLAYING',
    'games.playNow': 'Play now',

    'beauty.kicker': 'BEAUTY & SALON',
    'beauty.h1': 'Four iron perm courses,<br><span class="g">three salon apps.</span>',
    'beauty.lead': 'Iron perm instructor JOGUN — understand the standard, then flip it with experience.',
    'beauty.portraitAlt': 'JOGUN, iron perm instructor — black-and-white portrait',
    'beauty.chip': 'Iron perm instructor',
    'beauty.salonKicker': 'SALON APPS',
    'beauty.salonH': 'Three tools for a one-person salon.',
    'beauty.salonLead': 'Working out the mix, closing the month, counting stock. All free, all in your browser.',
    'salon.open': 'Open',

    'select.h1': 'Tested by me,<br><span class="g">recommended by me.</span>',
    'select.leadHtml': 'U-shaped insulated heat-perm clips · Blue Inshore lure rod · Root perm side-hair press clip · Down perm / heat perm papers · Magnetic neck mount — just my <span id="sel-count">5 PICKS</span>, tried on myself and worth recommending.',
    'select.count': '5 PICKS',
    'select.view': 'VIEW',
    'select.note': 'Some links in this section are affiliate links, and I may earn a small commission if you buy through them.',

    'card.newWindow': 'opens in a new window',
    'card.screen': 'screen',
    'card.productImg': 'product image',

    'foot.collab': 'Partnership & banner inquiries',
    'foot.visits': 'Total <b id="visits-n">{n}</b> visits',

    edu: {
      tagline: 'Understand the standard,\nthen flip it with experience.',
      lead: 'Same products, same iron, same technique. What changes the result is whether you understand the principle. The four-course archive of iron perm instructor JOGUN.',
      prep: '1 wig · perm iron · tripod · tail comb · tweezers',
      cost: 'Shared on request',
      courses: [
        { title: 'Basics course',            desc: 'Iron theory + core technique',              note: 'PDF materials included' },
        { title: 'Masterclass (3 sessions)',  desc: 'From diagnosis to finish',                 note: 'Includes one short-style cut' },
        { title: '1:1 private lesson (1–2 sessions)', desc: '1:1 or 2:1 — by arrangement',      note: 'Includes one short-style cut' },
        { title: 'Refresher course (1 session)', desc: 'A tailored review for anyone who learned before', note: 'Tailored review' }
      ],
      ctas: {
        'edu-apply': 'Apply for a class',
        'edu-dm': 'DM @soowan_jg',
        'edu-post': 'See the course details'
      }
    },
    gameDesc: {
      abyss: '3D boat jigging — the depth, the metal jig, and the pull of every jerk.',
      overcast: 'A reservoir on an overcast day — bass fishing that feels real.',
      'breakwater-cargo': '3D surf casting from the breakwater — rig up with a basket rig and go after black porgy.'
    },
    salonDesc: {
      mixlab: 'A recipe tool that works out your dye formula.',
      zerobalance: 'Sales, wages, and tax closing for a one-person salon.',
      zerocount: 'Barcode stock counts and reordering for the product shelf.'
    },
    selectTitle: {
      'u-clip': 'U-shaped insulated heat-perm clips, 10 pcs',
      s862ml: 'Blue Inshore lure rod S862ML',
      root: 'Root perm · side-hair press clip',
      paper: 'Down perm / heat perm papers',
      mount: 'Magnetic neck mount (smartphone holder)'
    }
  },

  /* ───────────────────────────── 日本語 ───────────────────────────── */
  ja: {
    'nav.homeAria': 'JOGUN STUDIO ホーム',
    'nav.menuAria': 'メインメニュー',
    'nav.games': 'ゲーム',
    'nav.beauty': 'ビューティー＆サロン',
    'nav.select': 'セレクト',
    'nav.backHome': 'ホームへ',

    'lang.aria': '言語',
    'lang.ko': '韓国語',
    'lang.en': 'English',
    'lang.ja': '日本語',
    'lang.zh': '中国語（簡体字）',
    'lang.tw': '中国語（繁体字）',
    'visits.aria': '累計 {n} 回アクセス',

    'voice.aria': 'JOGUNの声であいさつを再生',
    'voice.title': 'JOGUNの声のあいさつ',
    'voice.stop': '音声あいさつを停止',
    'voice.unavailAria': '音声あいさつは準備中です',
    'voice.pausedAria': '音声あいさつを続きから再生',
    'voice.msgPlaying': 'JOGUNの音声あいさつを再生しています。',
    'voice.msgPaused': '音声あいさつを一時停止しました。',
    'voice.msgEnded': '音声あいさつが終わりました。',
    'voice.msgError': '音声あいさつのファイルが見つかりません。',

    'home.tagAria': 'ブランドタグ',
    'home.h1': '昼は髪を切り、<br><span class="g">夜はゲームを作る。</span>',
    'home.sub': 'ひとつの場所にまとめました。入ってきたリンクに合わせて、ゲームはゲームだけ、教育とサロンアプリはその側だけがすぐに表示されます。',
    'home.cta1': 'ゲームをすぐプレイ',
    'home.cta2': '教育・サロンアプリを見る',
    'home.emblemAlt': 'JOGUN STUDIO メタルロゴ',

    'home.tileAbyssAria': 'ABYSS — 今すぐプレイ（新しいウィンドウで開きます）',
    'home.tileAbyssAlt': 'ABYSS キービジュアル — 青い海に浮かぶボートとメタリックなABYSSロゴ',
    'home.tileOvercastAria': 'OVERCAST — 今すぐプレイ（新しいウィンドウで開きます）',
    'home.tileOvercastAlt': 'OVERCAST キービジュアル — 曇りの日のリザーバーと秋の木々、OVERCASTロゴ',
    'home.tileBreakwaterAria': 'BREAKWATER CARGO — 今すぐプレイ（新しいウィンドウで開きます）',
    'home.tileBreakwaterAlt': 'BREAKWATER CARGO キービジュアル — 夕焼けの防波堤と赤い灯台、BREAKWATER CARGOのタイトル',
    'home.genreAbyss': 'ジギング',
    'home.genreOvercast': 'バス釣り',
    'home.genreBreakwater': '防波堤',
    'home.soon': '準備中',
    'home.soonAria': 'COMING SOON、準備中',

    'home.r1Title': '開いてすぐ遊べる、<br>無料のWeb釣りゲーム。',
    'home.r1Desc': 'ABYSS — 3D船上ジギング · OVERCAST — 3Dバス釣り · BREAKWATER CARGO — 防波堤のクロダイ遠投釣り。釣りゲーム3本、ブラウザですぐにプレイ、インストール不要。',
    'home.r1Cta': 'ゲームを見る',

    'home.r2Alt': 'アイロンパーマ講師 JOGUN のモノクロポートレート',
    'home.r2Chip': 'アイロンパーマ講師',
    'home.r2Title': 'アイロンパーマ4コース、<br>サロンアプリ3本。',
    'home.r2Desc': 'アイロンパーマ講師 JOGUN — 基本を理解し、経験でひっくり返す。ベーシック・マスタークラス・1:1個人レッスン・再教育講座、そして Mix lab・ZeroBalance・ZEROCOUNT。',
    'home.r2Cta': '講座・アプリを見る',

    'home.r3Alt': '根元パーマ・サイド押さえクリップの商品写真',
    'home.r3Chip': '5選',
    'home.r3Title': '自分で使ってみて、<br>おすすめします。',
    'home.r3Desc': 'ヒートパーマ用U字絶縁クリップ · ブルーインショア ルアーロッド · 根元パーマ用サイド押さえクリップ · ダウンパーマ／ヒートパーマ用ペーパー · マグネティック ネックマウント — 実際に使ってみて良かったものだけを5つ。',
    'home.r3Cta': 'おすすめを見る',

    'games.kicker': 'ゲーム',
    'games.h1': '開いてすぐ遊べる、<br><span class="g">無料のWeb釣りゲーム。</span>',
    'games.lead': 'ABYSS — 3D船上ジギング · OVERCAST — 3Dバス釣り · BREAKWATER CARGO — 防波堤のクロダイ遠投釣り。釣りゲーム3本、ブラウザですぐにプレイ、インストール不要。',
    'warn.aria': 'ホーム画面に追加の注意',
    'warn.title': 'ホーム画面に追加して<br>プレイしてください',
    'warn.body': 'SNSアプリ内のブラウザで開くと、<b class="hswarn-em">図鑑や記録が消えることがあります。</b>Safari・Chromeで開き<b class="hswarn-key">「ホーム画面に追加」</b>で保存してください。',
    'warn.tipIos': '⋯/共有 → ホーム画面に追加',
    'warn.tipAnd': '⋮ → ホーム画面に追加 / アプリを追加',
    'games.nowPlaying': 'NOW PLAYING',
    'games.playNow': '今すぐプレイ',

    'beauty.kicker': 'ビューティー＆サロン',
    'beauty.h1': 'アイロンパーマ4コース、<br><span class="g">サロンアプリ3本。</span>',
    'beauty.lead': 'アイロンパーマ講師 JOGUN — 基本を理解し、経験でひっくり返す。',
    'beauty.portraitAlt': 'アイロンパーマ講師 JOGUN のモノクロポートレート',
    'beauty.chip': 'アイロンパーマ講師',
    'beauty.salonKicker': 'サロンアプリ',
    'beauty.salonH': 'おひとりサロンのための、<br>3つの道具。',
    'beauty.salonLead': '計算する、締める、数える。すべてブラウザで無料です。',
    'salon.open': '開く',

    'select.h1': '自分で使ってみて、<br><span class="g">おすすめします。</span>',
    'select.leadHtml': 'ヒートパーマ用U字絶縁クリップ · ブルーインショア ルアーロッド · 根元パーマ用サイド押さえクリップ · ダウンパーマ／ヒートパーマ用ペーパー · マグネティック ネックマウント — 実際に使ってみて良かったものだけを<span id="sel-count">5選</span>。',
    'select.count': '5選',
    'select.view': '見る',
    'select.note': 'このセクションの一部のリンクはアフィリエイトリンクで、ご購入時に少額の手数料を受け取ることがあります。',

    'card.newWindow': '新しいウィンドウで開きます',
    'card.screen': 'の画面',
    'card.productImg': '商品画像',

    'foot.collab': 'コラボ・バナーに関するお問い合わせ',
    'foot.visits': '累計 <b id="visits-n">{n}</b> 回アクセス',

    edu: {
      tagline: '基本を理解し、\n経験でひっくり返す。',
      lead: '同じ薬剤、同じアイロン、同じ技術。仕上がりの差は「原理を理解しているか」にあります。アイロンパーマ講師 JOGUNの4コース・アーカイブ。',
      prep: 'ウィッグ1つ · アイロン · 三脚 · テールコーム · ピンセット',
      cost: 'お問い合わせ時にご案内',
      courses: [
        { title: 'ベーシック講座',          desc: 'アイロン理論＋基本テクニック',            note: 'PDF資料付き' },
        { title: 'マスタークラス（3回）',    desc: '診断から仕上げまで',                      note: 'ショートスタイルカット1作品含む' },
        { title: '1:1個人レッスン（1〜2回）', desc: '1:1または2:1で応相談',                   note: 'ショートスタイルカット1作品含む' },
        { title: '再教育講座（1回）',        desc: '以前に学んだ方のためのカスタム復習',        note: 'カスタム復習' }
      ],
      ctas: {
        'edu-apply': 'クラスを申し込む',
        'edu-dm': '@soowan_jg へお問い合わせ',
        'edu-post': '講座案内を見る'
      }
    },
    gameDesc: {
      abyss: '水深・メタルジグ・ジャークの手応えを味わう3D船上ジギング',
      overcast: '曇りの日のリザーバー、本物みたいなバス釣り',
      'breakwater-cargo': '防波堤からカゴ仕掛けでクロダイを狙う3D遠投釣り'
    },
    salonDesc: {
      mixlab: 'カラー剤の配合を計算するレシピツール',
      zerobalance: 'おひとりサロンの売上・給与・税金の締め処理',
      zerocount: 'バーコードで数える薬棚の棚卸し・発注'
    },
    selectTitle: {
      'u-clip': 'ヒートパーマ用U字絶縁クリップ 10個入り',
      s862ml: 'ブルーインショア ルアーロッド S862ML',
      root: '根元パーマ・サイド押さえクリップ',
      paper: 'ダウンパーマ／ヒートパーマ用ペーパー',
      mount: 'マグネティック ネックマウント（スマホ用）'
    }
  },

  /* ───────────────────────────── 简体中文 (zh) ───────────────────────────── */
  zh: {
    'nav.homeAria': 'JOGUN STUDIO 首页',
    'nav.menuAria': '主菜单',
    'nav.games': '游戏',
    'nav.beauty': '美业与沙龙',
    'nav.select': '精选',
    'nav.backHome': '返回首页',

    'lang.aria': '语言',
    'lang.ko': '韩语',
    'lang.en': '英语',
    'lang.ja': '日语',
    'lang.zh': '简体中文',
    'lang.tw': '繁体中文',
    'visits.aria': '累计 {n} 人访问',

    'voice.aria': '播放 JOGUN 语音欢迎问候',
    'voice.title': 'JOGUN 语音欢迎问候',
    'voice.stop': '停止 JOGUN 语音问候',
    'voice.unavailAria': 'JOGUN 语音问候准备中',
    'voice.pausedAria': '继续播放 JOGUN 语音问候',
    'voice.msgPlaying': '正在播放 JOGUN 语音问候。',
    'voice.msgPaused': '语音问候已暂停。',
    'voice.msgEnded': '语音问候播放完毕。',
    'voice.msgError': '找不到语音问候文件。',

    'home.tagAria': '品牌标签',
    'home.h1': '白天剪发，<br><span class="g">晚上做游戏。</span>',
    'home.sub': '全部汇集于此。通过哪个链接进来，就只显示哪一侧：游戏链接只看游戏，教育与沙龙应用链接只看那一侧。',
    'home.cta1': '立即玩游戏',
    'home.cta2': '查看教育与沙龙应用',
    'home.emblemAlt': 'JOGUN STUDIO 金属徽标',

    'home.tileAbyssAria': 'ABYSS — 立即游玩（在新窗口打开）',
    'home.tileAbyssAlt': 'ABYSS 主视觉 — 蓝色海面上的船与金属质感 ABYSS 标志',
    'home.tileOvercastAria': 'OVERCAST — 立即游玩（在新窗口打开）',
    'home.tileOvercastAlt': 'OVERCAST 主视觉 — 阴天的水库与秋树，OVERCAST 标志',
    'home.tileBreakwaterAria': 'BREAKWATER CARGO — 立即游玩（在新窗口打开）',
    'home.tileBreakwaterAlt': 'BREAKWATER CARGO 主视觉 — 晚霞中的防波堤与红色灯塔，BREAKWATER CARGO 标题',
    'home.genreAbyss': '船钓铁板',
    'home.genreOvercast': '鲈鱼路亚',
    'home.genreBreakwater': '防波堤远投',
    'home.soon': '即将推出',
    'home.soonAria': '即将推出，敬请期待',

    'home.r1Title': '无需安装，点开即玩，<br>免费网页钓鱼游戏。',
    'home.r1Desc': 'ABYSS — 3D 船钓铁板 · OVERCAST — 3D 鲈鱼路亚 · BREAKWATER CARGO — 防波堤黑鲷远投。3 款钓鱼游戏，浏览器直接开玩，无需安装。',
    'home.r1Cta': '去看游戏',

    'home.r2Alt': '电棒烫发讲师 JOGUN 黑白肖像照',
    'home.r2Chip': '电棒烫发讲师',
    'home.r2Title': '电棒烫发课程 4 门，<br>沙龙应用 3 款。',
    'home.r2Desc': '电棒烫发讲师 JOGUN — 先理解标准，再用经验颠覆。基础 · 大师课 · 1:1 私人课 · 复训课程，以及 Mix lab · ZeroBalance · ZEROCOUNT。',
    'home.r2Cta': '查看课程与应用',

    'home.r3Alt': '发根直烫 · 侧发压贴夹 商品照片',
    'home.r3Chip': '5 款精选',
    'home.r3Title': '亲自用过，<br>真心推荐。',
    'home.r3Desc': '热烫用 U 形绝缘夹 · Blue Inshore 路亚竿 · 发根直烫侧发压贴夹 · 服帖烫 / 热烫纸 · 磁吸颈挂支架 — 只留亲自用过、觉得不错的 5 款。',
    'home.r3Cta': '查看推荐好物',

    'games.kicker': '游戏',
    'games.h1': '无需安装，点开即玩，<br><span class="g">免费网页钓鱼游戏。</span>',
    'games.lead': 'ABYSS — 3D 船钓铁板 · OVERCAST — 3D 鲈鱼路亚 · BREAKWATER CARGO — 防波堤黑鲷远投。3 款钓鱼游戏，浏览器直接开玩，无需安装。',
    'warn.aria': '添加到主屏幕提示',
    'warn.title': '添加到主屏幕后再玩',
    'warn.body': '直接在 Instagram、KakaoTalk 应用里打开，<b class="hswarn-em">钓到的图鉴和记录可能会丢失！</b>请用 Safari / Chrome 打开，并通过<b class="hswarn-key">[添加到主屏幕]</b>保存。',
    'warn.tipIos': '⋯/分享 → 添加到主屏幕',
    'warn.tipAnd': '⋮ → 添加到主屏幕 / 安装应用',
    'games.nowPlaying': '正在游玩',
    'games.playNow': '立即游玩',

    'beauty.kicker': '美业与沙龙',
    'beauty.h1': '电棒烫发课程 4 门，<br><span class="g">沙龙应用 3 款。</span>',
    'beauty.lead': '电棒烫发讲师 JOGUN — 先理解标准，再用经验颠覆。',
    'beauty.portraitAlt': '电棒烫发讲师 JOGUN 黑白肖像照',
    'beauty.chip': '电棒烫发讲师',
    'beauty.salonKicker': '沙龙应用',
    'beauty.salonH': '一人沙龙的三种工具。',
    'beauty.salonLead': '算账、结算、盘点。全部在浏览器里免费使用。',
    'salon.open': '打开',

    'select.h1': '亲自用过，<br><span class="g">真心推荐。</span>',
    'select.leadHtml': '热烫用 U 形绝缘夹 · Blue Inshore 路亚竿 · 发根直烫侧发压贴夹 · 服帖烫 / 热烫纸 · 磁吸颈挂支架 — 只挑亲自用过、真心推荐的 <span id="sel-count">5 款精选</span>。',
    'select.count': '5 款精选',
    'select.view': '查看',
    'select.note': '本板块的部分链接为推广链接，通过链接购买时我可能会获得少量佣金。',

    'card.newWindow': '在新窗口打开',
    'card.screen': '画面',
    'card.productImg': '商品图片',

    'foot.collab': '合作·广告位咨询',
    'foot.visits': '累计 <b id="visits-n">{n}</b> 人访问',

    edu: {
      tagline: '先理解标准，\n再用经验颠覆。',
      lead: '同样的药水，同样的电棒，同样的手法。结果的差别在于是否理解了原理。电棒烫发讲师 JOGUN 的 4 门课程档案。',
      prep: '假发 1 顶 · 电棒 · 三脚架 · 尖尾梳 · 镊子',
      cost: '咨询时告知',
      courses: [
        { title: '基础课程',            desc: '电棒理论 + 基础手法',            note: '提供 PDF 资料' },
        { title: '大师课（3 次）',        desc: '从诊断到收尾',                   note: '含 1 款短发造型修剪' },
        { title: '1:1 私人课（1~2 次）',  desc: '可协商 1:1 或 2:1',              note: '含 1 款短发造型修剪' },
        { title: '复训课程（1 次）',      desc: '为以前学过的人量身复习',           note: '量身复习' }
      ],
      ctas: {
        'edu-apply': '申请课程',
        'edu-dm': '私信 @soowan_jg',
        'edu-post': '查看课程介绍'
      }
    },
    gameDesc: {
      abyss: '3D 船钓铁板 — 水深、铁板与每一次抽竿的手感。',
      overcast: '阴天的水库，真实感十足的鲈鱼路亚。',
      'breakwater-cargo': '在防波堤用饵笼钓组狙击黑鲷的 3D 远投。'
    },
    salonDesc: {
      mixlab: '计算染发剂配方的配方工具',
      zerobalance: '一人沙龙的营业额、工资与税务结算',
      zerocount: '用条码盘点发品柜库存与补货'
    },
    selectTitle: {
      'u-clip': '热烫用 U 形绝缘夹 10 个装',
      s862ml: 'Blue Inshore 路亚竿 S862ML',
      root: '发根直烫 · 侧发压贴夹',
      paper: '服帖烫 / 热烫纸',
      mount: '磁吸颈挂支架（手机用）'
    }
  },

  /* ───────────────────────────── 繁體中文 (tw · 台灣) ───────────────────────────── */
  /* v10.6 — zh(簡體) 번역을 대만 번체·대만식 용어로 100% 변환 (遊戲 · 釣魚 · 影片 · 連結 · 檔案 · 儲存 · 選單 · 視窗 · 應用程式 …) */
  tw: {
    'nav.homeAria': 'JOGUN STUDIO 首頁',
    'nav.menuAria': '主選單',
    'nav.games': '遊戲',
    'nav.beauty': '美業與沙龍',
    'nav.select': '精選',
    'nav.backHome': '返回首頁',

    'lang.aria': '語言',
    'lang.ko': '韓語',
    'lang.en': '英語',
    'lang.ja': '日語',
    'lang.zh': '簡體中文',
    'lang.tw': '繁體中文',
    'visits.aria': '累計 {n} 人訪問',

    'voice.aria': '播放 JOGUN 語音歡迎問候',
    'voice.title': 'JOGUN 語音歡迎問候',
    'voice.stop': '停止 JOGUN 語音問候',
    'voice.unavailAria': 'JOGUN 語音問候準備中',
    'voice.pausedAria': '繼續播放 JOGUN 語音問候',
    'voice.msgPlaying': '正在播放 JOGUN 語音問候。',
    'voice.msgPaused': '語音問候已暫停。',
    'voice.msgEnded': '語音問候播放完畢。',
    'voice.msgError': '找不到語音問候檔案。',

    'home.tagAria': '品牌標籤',
    'home.h1': '白天剪髮，<br><span class="g">晚上做遊戲。</span>',
    'home.sub': '全部匯集於此。透過哪個連結進來，就只顯示那一邊：遊戲連結只看遊戲，教育與沙龍應用程式連結只看那一邊。',
    'home.cta1': '立即玩遊戲',
    'home.cta2': '查看教育與沙龍應用程式',
    'home.emblemAlt': 'JOGUN STUDIO 金屬徽標',

    'home.tileAbyssAria': 'ABYSS — 立即遊玩（在新視窗開啟）',
    'home.tileAbyssAlt': 'ABYSS 主視覺 — 藍色海面上的船與金屬質感 ABYSS 標誌',
    'home.tileOvercastAria': 'OVERCAST — 立即遊玩（在新視窗開啟）',
    'home.tileOvercastAlt': 'OVERCAST 主視覺 — 陰天的水庫與秋樹，OVERCAST 標誌',
    'home.tileBreakwaterAria': 'BREAKWATER CARGO — 立即遊玩（在新視窗開啟）',
    'home.tileBreakwaterAlt': 'BREAKWATER CARGO 主視覺 — 晚霞中的防波堤與紅色燈塔，BREAKWATER CARGO 標題',
    'home.genreAbyss': '船釣鐵板',
    'home.genreOvercast': '鱸魚路亞',
    'home.genreBreakwater': '防波堤遠投',
    'home.soon': '即將推出',
    'home.soonAria': '即將推出，敬請期待',

    'home.r1Title': '無需安裝，點開即玩，<br>免費網頁釣魚遊戲。',
    'home.r1Desc': 'ABYSS — 3D 船釣鐵板 · OVERCAST — 3D 鱸魚路亞 · BREAKWATER CARGO — 防波堤黑鯛遠投。3 款釣魚遊戲，瀏覽器直接開玩，無需安裝。',
    'home.r1Cta': '去看遊戲',

    'home.r2Alt': '電棒燙講師 JOGUN 黑白肖像照',
    'home.r2Chip': '電棒燙講師',
    'home.r2Title': '電棒燙課程 4 門，<br>沙龍應用程式 3 款。',
    'home.r2Desc': '電棒燙講師 JOGUN — 先理解標準，再用經驗顛覆。基礎 · 大師課 · 1:1 私人課 · 複訓課程，以及 Mix lab · ZeroBalance · ZEROCOUNT。',
    'home.r2Cta': '查看課程與應用程式',

    'home.r3Alt': '髮根直燙 · 側髮壓貼夾 商品照片',
    'home.r3Chip': '5 款精選',
    'home.r3Title': '親自用過，<br>真心推薦。',
    'home.r3Desc': '熱燙用 U 形絕緣夾 · Blue Inshore 路亞竿 · 髮根直燙側髮壓貼夾 · 服貼燙 / 熱燙紙 · 磁吸頸掛支架 — 只留親自用過、覺得不錯的 5 款。',
    'home.r3Cta': '查看推薦好物',

    'games.kicker': '遊戲',
    'games.h1': '無需安裝，點開即玩，<br><span class="g">免費網頁釣魚遊戲。</span>',
    'games.lead': 'ABYSS — 3D 船釣鐵板 · OVERCAST — 3D 鱸魚路亞 · BREAKWATER CARGO — 防波堤黑鯛遠投。3 款釣魚遊戲，瀏覽器直接開玩，無需安裝。',
    'warn.aria': '加入主畫面提示',
    'warn.title': '加入主畫面後再玩',
    'warn.body': '直接在 Instagram、KakaoTalk 應用程式裡開啟，<b class="hswarn-em">釣到的圖鑑和紀錄可能會遺失！</b>請用 Safari / Chrome 開啟，並透過<b class="hswarn-key">[加入主畫面]</b>儲存。',
    'warn.tipIos': '⋯/分享 → 加入主畫面',
    'warn.tipAnd': '⋮ → 加入主畫面 / 安裝應用程式',
    'games.nowPlaying': '正在遊玩',
    'games.playNow': '立即遊玩',

    'beauty.kicker': '美業與沙龍',
    'beauty.h1': '電棒燙課程 4 門，<br><span class="g">沙龍應用程式 3 款。</span>',
    'beauty.lead': '電棒燙講師 JOGUN — 先理解標準，再用經驗顛覆。',
    'beauty.portraitAlt': '電棒燙講師 JOGUN 黑白肖像照',
    'beauty.chip': '電棒燙講師',
    'beauty.salonKicker': '沙龍應用程式',
    'beauty.salonH': '一人沙龍的三種工具。',
    'beauty.salonLead': '算帳、結算、盤點。全部在瀏覽器裡免費使用。',
    'salon.open': '開啟',

    'select.h1': '親自用過，<br><span class="g">真心推薦。</span>',
    'select.leadHtml': '熱燙用 U 形絕緣夾 · Blue Inshore 路亞竿 · 髮根直燙側髮壓貼夾 · 服貼燙 / 熱燙紙 · 磁吸頸掛支架 — 只挑親自用過、真心推薦的 <span id="sel-count">5 款精選</span>。',
    'select.count': '5 款精選',
    'select.view': '查看',
    'select.note': '本區塊的部分連結為推廣連結，透過連結購買時我可能會獲得少量佣金。',

    'card.newWindow': '在新視窗開啟',
    'card.screen': '畫面',
    'card.productImg': '商品圖片',

    'foot.collab': '合作·廣告位諮詢',
    'foot.visits': '累計 <b id="visits-n">{n}</b> 人訪問',

    edu: {
      tagline: '先理解標準，\n再用經驗顛覆。',
      lead: '同樣的藥水，同樣的電棒，同樣的手法。結果的差別在於是否理解了原理。電棒燙講師 JOGUN 的 4 門課程檔案。',
      prep: '假髮 1 頂 · 電棒 · 三腳架 · 尖尾梳 · 鑷子',
      cost: '諮詢時告知',
      courses: [
        { title: '基礎課程',            desc: '電棒理論 + 基礎手法',            note: '提供 PDF 資料' },
        { title: '大師課（3 次）',        desc: '從診斷到收尾',                   note: '含 1 款短髮造型修剪' },
        { title: '1:1 私人課（1~2 次）',  desc: '可協商 1:1 或 2:1',              note: '含 1 款短髮造型修剪' },
        { title: '複訓課程（1 次）',      desc: '為以前學過的人量身複習',           note: '量身複習' }
      ],
      ctas: {
        'edu-apply': '申請課程',
        'edu-dm': '私訊 @soowan_jg',
        'edu-post': '查看課程介紹'
      }
    },
    gameDesc: {
      abyss: '3D 船釣鐵板 — 水深、鐵板與每一次抽竿的手感。',
      overcast: '陰天的水庫，真實感十足的鱸魚路亞。',
      'breakwater-cargo': '在防波堤用餌籠釣組狙擊黑鯛的 3D 遠投。'
    },
    salonDesc: {
      mixlab: '計算染髮劑配方的配方工具',
      zerobalance: '一人沙龍的營業額、薪資與稅務結算',
      zerocount: '用條碼盤點髮品櫃庫存與補貨'
    },
    selectTitle: {
      'u-clip': '熱燙用 U 形絕緣夾 10 個裝',
      s862ml: 'Blue Inshore 路亞竿 S862ML',
      root: '髮根直燙 · 側髮壓貼夾',
      paper: '服貼燙 / 熱燙紙',
      mount: '磁吸頸掛支架（手機用）'
    }
  }
};
