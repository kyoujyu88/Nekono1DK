// ねこの1DK — a cozy pixel-art cat room idle game
'use strict'
;(async () => {
  const palcade = await Palcade.init({ startScreen: true })
  const analytics = palcade.world && palcade.world.analytics
  const onb = (n, name) => { try { analytics && analytics.logOnboardingFunnelStep(n, name) } catch (e) {} }

  // ---------------- i18n ----------------
  const text = await palcade.i18n.create({
    messages: {
      ja: {
        title: 'ねこの1DK',
        subtitle: 'ドット絵ねこが あつまる 小さなおへや',
        start: 'クリック / タップで はじめる',
        loading: 'よみこみ中…',
        controls: '家具を置いて、ごはんを入れて、のんびり待とう。ねこをタップでなでる、にぼしをタップで拾う。時間帯も変えられるよ。',
        food: 'ごはん',
        foodEmpty: 'からっぽ',
        book: 'ねこ図鑑',
        sound: 'おと',
        soundOn: 'ON',
        soundOff: 'OFF',
        timeTitle: 'おへやの時間帯',
        timeAuto: '実時間にあわせる（いま：{cur}）',
        timeBtnAuto: '自動({cur})',
        t_morning: 'あさ',
        t_day: 'ひる',
        t_evening: 'ゆうがた',
        t_night: 'よる',
        opt_morning: 'あさ（さわやか朝焼け）',
        opt_day: 'ひる（ぽかぽか陽だまり）',
        opt_evening: 'ゆうがた（茜色の夕暮れ）',
        opt_night: 'よる（月あかりとランプ）',
        shopTitle: '家具（設置 {placed}/{slots}・所持 {owned}/{total}）',
        shopHint: '家具をえらんで、ゆかの ○ に置こう',
        owned: '持ってる',
        placed: '設置中',
        hintPlace: '置きたい場所の ○ をタップ（キャンセルは右クリック / もう一度タップ）',
        hintFood: 'ごはん皿をタップして ごはんを入れよう',
        hintFirst: '下の家具から えらんで置いてみよう',
        hintWait: 'ねこが来るのを のんびり待とう…',
        hintGift: 'ねこが にぼしを置いていったよ！タップで拾おう',
        notEnough: 'にぼしが たりない…',
        bought: '{name} を手に入れた！',
        store: 'しまう',
        move: 'うごかす',
        close: 'とじる',
        kibble: 'カリカリ（無料・1時間）',
        tuna: '高級ツナ缶（1時間・レアねこ）',
        sashimi: '特上おさしみ（1.5時間・超レアねこ）',
        foodTitle: 'ごはん皿',
        newCat: 'はじめて {name} が来た！',
        welcomeTitle: 'おかえりなさい',
        welcomeBody: 'るすの間に ねこが {n} 回 あそびに来たよ。',
        welcomeNone: 'るすの間は しずかだったみたい。',
        welcomeFood: 'ごはんが なくなっています。',
        ok: 'OK',
        bookTitle: 'ねこ図鑑  {n} / {total}',
        visits: 'きた回数 {n}',
        unknown: '？？？',
        petted: 'なでなで',
        // 家具（既存8種 + 新規7種）
        f_box: 'ダンボール', f_yarn: '毛糸玉', f_mouse: 'ねずみおもちゃ', f_bed: 'ねこベッド',
        f_cushion: 'ざぶとん', f_scratcher: '爪とぎポール', f_grass: 'ねこ草', f_rug: 'ひだまりラグ',
        f_tunnel: 'ねこトンネル', f_chabudai: 'ちゃぶ台', f_lamp: 'レトロランプ', f_tower: 'キャットタワー',
        f_stove: 'だるまストーブ', f_kotatsu: 'こたつ', f_castle: 'デラックス猫御殿',
        // ねこ（既存8種 + 新規6種）
        c_tora: 'ちゃとら', c_mike: 'みけ', c_kuro: 'くろ', c_shiro: 'しろ', c_saba: 'さばとら',
        c_hachi: 'はちわれ', c_cha: 'ちゃしろ', c_kiji: 'きじとら', c_russian: 'ロシアン',
        c_mofu: 'もふまる', c_siam: 'シャムさん', c_hoshi: 'ほしぞら', c_maneki: 'まねき', c_king: 'おやぶん',
        d_tora: '人なつっこい。ダンボールが だいすき。',
        d_mike: '気まぐれ。毛糸玉や ねずみでよく遊ぶ。',
        d_kuro: 'しずかな ねこ。トンネルや ねこ草が好き。',
        d_shiro: 'ふわふわのオッドアイ。ベッドが好き。',
        d_saba: 'のんびりや。ざぶとんや ラグでごろごろ。',
        d_hachi: 'くいしんぼう。ちゃぶ台や こたつが好き。',
        d_cha: 'ひなたぼっこ好き。あさや ひるによく来る。',
        d_kiji: '元気いっぱい！爪とぎや おもちゃに夢中。',
        d_russian: '気品ある毛並み。夕暮れや ランプのそばが好き。',
        d_mofu: 'たれ耳のもふもふ。ストーブの前で ぬくぬく。',
        d_siam: 'めったに来ない。高い所と ごちそうが好き。',
        d_hoshi: '夜に現れる 星模様のねこ。ランプや猫御殿が好き。',
        d_maneki: '福をよぶ招きねこ！ちゃぶ台と ごちそうが好き。',
        d_king: 'こたつや猫御殿と ごちそうが そろうと…？',
        h_tora: 'ダンボールが好きらしい', h_mike: '毛糸玉や ねずみが好きらしい', h_kuro: 'トンネルが好きらしい',
        h_shiro: 'ふかふかベッドが好きらしい', h_saba: 'ざぶとんや ラグが好きらしい', h_hachi: 'ちゃぶ台や ダンボールに来る',
        h_cha: 'あさ・ひるの ひだまりラグが好きらしい', h_kiji: '爪とぎポールや おもちゃが好きらしい',
        h_russian: 'ゆうがたや レトロランプが好きらしい', h_mofu: 'あたたかいストーブや ベッドが好きらしい',
        h_siam: '高いタワーと ごちそう…？', h_hoshi: 'よるの時間帯に 明かりや高い所へ…？',
        h_maneki: 'ちゃぶ台と ごちそうが そろうと…？', h_king: 'こたつや猫御殿と ごちそう…？',
      },
      en: {
        title: 'Neko no 1DK',
        subtitle: 'A tiny room where pixel cats drop by',
        start: 'Click / Tap to start',
        loading: 'Loading…',
        controls: 'Place furniture, fill the bowl and wait. Pet cats, collect sardines, and switch the room time of day anytime.',
        food: 'Food',
        foodEmpty: 'Empty',
        book: 'Cat Book',
        sound: 'Sound',
        soundOn: 'ON',
        soundOff: 'OFF',
        timeTitle: 'Time of Day',
        timeAuto: 'Match real time (Now: {cur})',
        timeBtnAuto: 'Auto({cur})',
        t_morning: 'Morning',
        t_day: 'Day',
        t_evening: 'Evening',
        t_night: 'Night',
        opt_morning: 'Morning (Fresh Dawn)',
        opt_day: 'Daytime (Warm Sunbeams)',
        opt_evening: 'Evening (Amber Sunset)',
        opt_night: 'Night (Moonlight & Lamps)',
        shopTitle: 'Furniture ({placed}/{slots} placed · {owned}/{total} owned)',
        shopHint: 'Pick an item and place it on a ○ on the floor',
        owned: 'Owned',
        placed: 'Placed',
        hintPlace: 'Tap a ○ to place it (right-click or tap the item again to cancel)',
        hintFood: 'Tap the bowl to put out some food',
        hintFirst: 'Pick furniture below and place it',
        hintWait: 'Relax and wait for cats to visit…',
        hintGift: 'A cat left sardines! Tap to pick them up',
        notEnough: 'Not enough sardines…',
        bought: 'Got the {name}!',
        store: 'Put away',
        move: 'Move',
        close: 'Close',
        kibble: 'Kibble (free, 1 hour)',
        tuna: 'Fancy tuna (1h, rare cats)',
        sashimi: 'Deluxe sashimi (1.5h, ultra rare)',
        foodTitle: 'Food bowl',
        newCat: '{name} visited for the first time!',
        welcomeTitle: 'Welcome back',
        welcomeBody: 'Cats dropped by {n} times while you were away.',
        welcomeNone: 'It was quiet while you were away.',
        welcomeFood: 'The food bowl is empty.',
        ok: 'OK',
        bookTitle: 'Cat Book  {n} / {total}',
        visits: 'Visits {n}',
        unknown: '???',
        petted: 'Pet',
        f_box: 'Cardboard Box', f_yarn: 'Yarn Ball', f_mouse: 'Toy Mouse', f_bed: 'Cat Bed',
        f_cushion: 'Zabuton', f_scratcher: 'Scratching Post', f_grass: 'Cat Grass', f_rug: 'Sunny Rug',
        f_tunnel: 'Cat Tunnel', f_chabudai: 'Tea Table', f_lamp: 'Retro Lamp', f_tower: 'Cat Tower',
        f_stove: 'Wood Stove', f_kotatsu: 'Kotatsu', f_castle: 'Cat Castle',
        c_tora: 'Ginger', c_mike: 'Calico', c_kuro: 'Shadow', c_shiro: 'Snowball', c_saba: 'Mackerel',
        c_hachi: 'Tuxedo', c_cha: 'Sunny', c_kiji: 'Brindle', c_russian: 'Bluebell',
        c_mofu: 'Mofumaru', c_siam: 'Lady Siam', c_hoshi: 'Starlight', c_maneki: 'Lucky', c_king: 'The Boss',
        d_tora: 'Friendly. Loves cardboard boxes.',
        d_mike: 'Whimsical. Plays with yarn and toy mice.',
        d_kuro: 'A quiet cat. Likes tunnels and cat grass.',
        d_shiro: 'Fluffy odd-eyed cat. Loves napping in beds.',
        d_saba: 'Laid-back. Lounges on cushions and rugs.',
        d_hachi: 'A big eater. Likes the tea table and kotatsu.',
        d_cha: 'Loves sunbathing in the morning and afternoon.',
        d_kiji: 'Full of energy! Loves scratching posts and toys.',
        d_russian: 'Graceful coat. Fond of evenings and warm lamps.',
        d_mofu: 'Fluffy fold-ear cat. Warms up by the stove.',
        d_siam: 'Rarely visits. Likes high places and treats.',
        d_hoshi: 'A starry cat seen at night near lamps and towers.',
        d_maneki: 'Brings good fortune! Loves tea tables and treats.',
        d_king: 'When a kotatsu or castle meets fancy feasts…?',
        h_tora: 'Seems to like boxes', h_mike: 'Seems to like yarn and mice', h_kuro: 'Seems to like tunnels',
        h_shiro: 'Seems to like soft beds', h_saba: 'Seems to like cushions and rugs', h_hachi: 'Likes boxes and tea tables',
        h_cha: 'Likes sunny rugs in morning or day', h_kiji: 'Likes scratching posts and toys',
        h_russian: 'Likes evenings and retro lamps', h_mofu: 'Likes the cozy wood stove',
        h_siam: 'High towers and fancy food…?', h_hoshi: 'Visits at night near warm lights…?',
        h_maneki: 'A tea table and gourmet fish…?', h_king: 'A kotatsu or castle with fancy food…?',
      },
    },
  })

  // ---------------- data ----------------
  const W = 512, H = 341
  const ENTRANCE = { x: 240, y: 300 }
  const HUMAN_BED = { x: 432, y: 84, approachX: 416, approachY: 136 }
  // 既存6箇所（0..5）を維持しつつ、キッチン前・窓辺・中央・日向脇・玄関脇の5箇所を追加（計11箇所）
  const SLOTS = [
    { x: 95,  y: 170, sun: false }, // 0: 左中段
    { x: 205, y: 128, sun: false }, // 1: 左奥・本棚前
    { x: 318, y: 118, sun: true  }, // 2: 右奥・日向
    { x: 420, y: 180, sun: false }, // 3: 右中段・ベッド前
    { x: 160, y: 246, sun: false }, // 4: 左手前
    { x: 305, y: 240, sun: true  }, // 5: 右手前・日向
    { x: 136, y: 114, sun: false }, // 6: 左上・キッチン横
    { x: 264, y: 112, sun: true  }, // 7: 中央奥・窓辺特等席
    { x: 242, y: 184, sun: false }, // 8: お部屋の真ん中
    { x: 348, y: 172, sun: true  }, // 9: 右中・日向わき
    { x: 438, y: 226, sun: false }, // 10: 右下・玄関わき
  ]
  const BOWL = { x: 400, y: 262 }

  const FURN = {
    box:       { cost: 0,   play: true,  spots: [{ x: 0, y: -14, pose: 'sleep', front: true, fixedPose: true }], fav: { tora: 5, hachi: 3, kiji: 2, kuro: 1 } },
    yarn:      { cost: 50,  play: true,  spots: [{ x: -22, y: 2, pose: 'sit' }], fav: { mike: 5, kiji: 3, tora: 2, cha: 1 } },
    mouse:     { cost: 80,  play: true,  spots: [{ x: -20, y: 2, pose: 'sit' }], fav: { kiji: 5, mike: 4, cha: 2, tora: 2 } },
    bed:       { cost: 100, play: false, spots: [{ x: 0, y: -10, pose: 'sleep', front: true }], fav: { shiro: 5, mofu: 3, mike: 2, saba: 1 } },
    cushion:   { cost: 150, play: false, spots: [{ x: 0, y: -16, pose: 'sleep', front: true }], fav: { saba: 5, russian: 3, hachi: 2, shiro: 1 } },
    scratcher: { cost: 180, play: true,  spots: [{ x: -22, y: 2, pose: 'sit' }], fav: { kiji: 5, tora: 3, cha: 3, saba: 1 } },
    grass:     { cost: 220, play: true,  spots: [{ x: 22, y: 3, pose: 'sit' }], fav: { kuro: 4, cha: 3, saba: 2, russian: 2 } },
    rug:       { cost: 260, play: false, flat: true, spots: [{ x: -17, y: -8, pose: 'sleep', front: true }, { x: 18, y: -6, pose: 'sit', front: true }], fav: { cha: 5, saba: 4, mofu: 3, shiro: 2 } },
    tunnel:    { cost: 320, play: true,  spots: [{ x: -26, y: 3, pose: 'sit' }, { x: 8, y: -12, pose: 'sleep', front: true, fixedPose: true }], fav: { kuro: 5, kiji: 3, hachi: 2, mike: 2 } },
    chabudai:  { cost: 380, play: false, spots: [{ x: -30, y: 2, pose: 'sit' }, { x: 30, y: 4, pose: 'sleep' }], fav: { hachi: 5, maneki: 4, tora: 2, saba: 2 } },
    lamp:      { cost: 420, play: false, glow: { r: 78, yOff: -56, col: [255, 200, 105] }, spots: [{ x: 20, y: 2, pose: 'sit' }], fav: { russian: 5, hoshi: 5, kuro: 3, siam: 2 } },
    tower:     { cost: 480, play: true,  spots: [{ x: -14, y: -36, pose: 'sit', front: true, high: true }, { x: 7, y: -73, pose: 'sleep', front: true, high: true }], fav: { siam: 4, kiji: 3, shiro: 2, hoshi: 2 } },
    stove:     { cost: 560, play: false, glow: { r: 84, yOff: -24, col: [255, 145, 65] }, steam: true, spots: [{ x: -22, y: 10, pose: 'sleep', front: true }, { x: 22, y: 8, pose: 'sit', front: true }], fav: { mofu: 6, shiro: 4, russian: 3, cha: 2 } },
    kotatsu:   { cost: 650, play: false, glow: { r: 58, yOff: -12, col: [255, 140, 80] }, spots: [{ x: -26, y: 6, pose: 'sleep' }, { x: 26, y: 8, pose: 'sit' }], fav: { hachi: 4, saba: 4, mofu: 3, king: 3 } },
    castle:    { cost: 900, play: true,  spots: [{ x: -11, y: -7, pose: 'sleep', front: true }, { x: 18, y: -57, pose: 'sit', front: true, high: true }, { x: -15, y: -79, pose: 'sleep', front: true, high: true }], fav: { siam: 4, hoshi: 4, mofu: 3, maneki: 3, king: 2 } },
  }
  const FURN_ORDER = [
    'box', 'yarn', 'mouse', 'bed', 'cushion', 'scratcher', 'grass',
    'rug', 'tunnel', 'chabudai', 'lamp', 'tower', 'stove', 'kotatsu', 'castle',
  ]

  const CATS = {
    tora:    { base: 3.0, gift: [3, 6],   stay: [150, 300], timePref: { morning: 1.3, day: 1.2 } },
    mike:    { base: 2.2, gift: [3, 7],   stay: [120, 260], timePref: { evening: 1.3, day: 1.1 } },
    kuro:    { base: 2.0, gift: [4, 8],   stay: [150, 300], timePref: { evening: 1.3, night: 1.5 } },
    shiro:   { base: 1.4, gift: [5, 9],   stay: [180, 360], timePref: { day: 1.3, night: 1.1 } },
    saba:    { base: 2.2, gift: [3, 7],   stay: [180, 360], timePref: { day: 1.2, evening: 1.2 } },
    hachi:   { base: 2.8, gift: [3, 6],   stay: [150, 300], timePref: { morning: 1.2, evening: 1.2 } },
    cha:     { base: 2.4, gift: [4, 8],   stay: [150, 320], timePref: { morning: 1.6, day: 1.6, night: 0.5 } },
    kiji:    { base: 2.3, gift: [4, 8],   stay: [130, 270], timePref: { morning: 1.5, evening: 1.4 } },
    russian: { base: 1.3, gift: [6, 11],  stay: [160, 320], timePref: { evening: 1.8, night: 1.4 } },
    mofu:    { base: 1.2, gift: [7, 13],  stay: [190, 380], timePref: { day: 1.2, night: 1.5 } },
    siam:    { base: 0.25, gift: [14, 24], stay: [120, 240], tuna: 3.0, timePref: { evening: 1.4 } },
    hoshi:   { base: 0.05, gift: [22, 38], stay: [140, 280], nightOnly: true },
    maneki:  { base: 0.05, gift: [35, 55], stay: [140, 260] },
    king:    { base: 0,    gift: [60, 95], stay: [180, 300] },
  }
  const CAT_ORDER = [
    'tora', 'mike', 'kuro', 'shiro', 'saba', 'hachi',
    'cha', 'kiji', 'russian', 'mofu', 'siam', 'hoshi', 'maneki', 'king',
  ]

  const FOOD_TYPES = {
    kibble:  { cost: 0,   ms: 60 * 60 * 1000, rate: 1.0,  rare: 0.3, giftBonus: 0, bowl: 'bowl_kibble' },
    tuna:    { cost: 60,  ms: 60 * 60 * 1000, rate: 1.55, rare: 1.0, giftBonus: 1, bowl: 'bowl_tuna' },
    sashimi: { cost: 140, ms: 90 * 60 * 1000, rate: 2.0,  rare: 1.9, giftBonus: 3, bowl: 'bowl_sashimi' },
  }
  const ARRIVE_RATE = 1 / 44 // 空きスポットあたり毎秒の到着確率基準

  const TIME_PERIODS = ['morning', 'day', 'evening', 'night']
  const TIME_ICONS = { morning: '🌅', day: '☀️', evening: '🌇', night: '🌙' }
  const ROOM_IMG_KEY = { morning: 'room_morning', day: 'room', evening: 'room_evening', night: 'room_night' }

  // ---------------- assets ----------------
  const img = {}
  const walkAlt = {} // オフスクリーン生成する歩行2コマ目スプライト
  const sounds = {}
  const imageList = ['room', 'room_morning', 'room_evening', 'room_night']
  for (const f of FURN_ORDER) imageList.push('sprites/f_' + f)
  for (const c of CAT_ORDER) for (const p of ['sit', 'sleep', 'walk']) imageList.push(`sprites/cat_${c}_${p}`)
  imageList.push('sprites/bowl_empty', 'sprites/bowl_kibble', 'sprites/bowl_tuna', 'sprites/bowl_sashimi', 'sprites/icon_fish_s', 'sprites/icon_heart_s')
  const soundList = ['meow1', 'meow2', 'purr', 'coin', 'place', 'click', 'food', 'jingle']

  // 歩行スプライトから脚がすれ違う中間ステップ（2コマ目）を生成
  function buildWalkFrames() {
    for (const c of CAT_ORDER) {
      const src = img[`sprites/cat_${c}_walk`]
      if (!src || src.width <= 1) continue
      const cv = document.createElement('canvas')
      cv.width = src.width; cv.height = src.height
      const cx = cv.getContext('2d')
      cx.imageSmoothingEnabled = false
      const splitY = Math.floor(src.height * 0.72)
      const legH = src.height - splitY
      // 上半身（頭・胴体・しっぽ）を1px下げてしっぽ側にわずかな動きをつける
      cx.drawImage(src, 0, 0, src.width, splitY, 0, 1, src.width, splitY)
      // 脚部を中央にキュッと寄せて前足・後ろ足が交差する歩行コマを表現
      const squeezeW = Math.max(4, Math.round(src.width * 0.64))
      const offsetX = Math.round((src.width - squeezeW) * 0.54)
      cx.drawImage(src, 0, splitY, src.width, legH, offsetX, splitY, squeezeW, legH)
      walkAlt[c] = cv
    }
  }

  // ---------------- DOM ----------------
  const $ = (id) => document.getElementById(id)
  const canvas = $('view'), ctx = canvas.getContext('2d')
  let scale = 2, k = 2, offX = 0, offY = 0
  function resize() {
    const ww = window.innerWidth, wh = window.innerHeight
    scale = Math.min(ww / W, wh / H)
    const dpr = window.devicePixelRatio || 1
    k = Math.max(1, Math.ceil(scale * dpr))
    canvas.width = W * k; canvas.height = H * k
    canvas.style.width = W * scale + 'px'; canvas.style.height = H * scale + 'px'
    offX = (ww - W * scale) / 2; offY = (wh - H * scale) / 2
    canvas.style.left = offX + 'px'; canvas.style.top = offY + 'px'
  }
  window.addEventListener('resize', resize); resize()

  // ---------------- audio ----------------
  let actx = null, master = null, bgmGain = null, sfxGain = null, bgmSrc = null, bgmBuf = null
  let muted = false
  async function loadAudio() {
    for (const s of soundList) {
      try { sounds[s] = await (await fetch(`audio/${s}.mp3`)).arrayBuffer() } catch (e) { console.warn('sound', s, e) }
    }
    try { bgmBuf = await (await fetch('audio/bgm.mp3')).arrayBuffer() } catch (e) { console.warn('bgm', e) }
  }
  async function initAudio() {
    if (actx) return
    actx = new (window.AudioContext || window.webkitAudioContext)()
    master = actx.createGain(); master.connect(actx.destination)
    bgmGain = actx.createGain(); bgmGain.gain.value = 0.42; bgmGain.connect(master)
    sfxGain = actx.createGain(); sfxGain.gain.value = 1; sfxGain.connect(master)
    for (const s of soundList) if (sounds[s] instanceof ArrayBuffer) {
      try { sounds[s] = await actx.decodeAudioData(sounds[s]) } catch (e) { sounds[s] = null }
    }
    if (bgmBuf instanceof ArrayBuffer) { try { bgmBuf = await actx.decodeAudioData(bgmBuf) } catch (e) { bgmBuf = null } }
    master.gain.value = muted ? 0 : 1
  }
  function startBgm() {
    if (!actx || !bgmBuf || bgmSrc) return
    bgmSrc = actx.createBufferSource(); bgmSrc.buffer = bgmBuf; bgmSrc.loop = true
    bgmSrc.connect(bgmGain); bgmSrc.start()
  }
  function sfx(name, vol = 1, rate = 1) {
    if (!actx || !sounds[name] || !(sounds[name] instanceof AudioBuffer)) return
    const s = actx.createBufferSource(); s.buffer = sounds[name]; s.playbackRate.value = rate
    const g = actx.createGain(); g.gain.value = vol
    s.connect(g); g.connect(sfxGain); s.start()
  }
  function setMuted(m) {
    muted = m
    if (master) master.gain.setTargetAtTime(m ? 0 : 1, actx.currentTime, 0.05)
    renderText()
  }

  // ---------------- state & time of day ----------------
  const SAVE_VERSION = 2
  const newState = () => ({
    v: SAVE_VERSION, fish: 50,
    owned: ['box'],
    slots: Array.from({ length: SLOTS.length }, (_, i) => (i === 2 ? 'box' : null)),
    food: { type: 'kibble', until: 0 },
    visits: [], gifts: [],
    book: {}, totalVisits: 0, lastSeen: Date.now(), muted: false,
    timeMode: 'auto', // 'auto' | 'morning' | 'day' | 'evening' | 'night'
  })
  let S = newState()
  let started = false

  function realPeriodAt(ts) {
    const h = new Date(ts).getHours()
    if (h >= 5 && h < 10) return 'morning'
    if (h >= 10 && h < 16) return 'day'
    if (h >= 16 && h < 19) return 'evening'
    return 'night'
  }
  function getPeriodAt(ts = Date.now()) {
    return S.timeMode === 'auto' ? realPeriodAt(ts) : (TIME_PERIODS.includes(S.timeMode) ? S.timeMode : 'day')
  }

  // 時間帯切り替え時のなめらかなクロスフェード管理
  let curPeriod = 'day', prevPeriod = 'day', periodBlend = 1

  function migrateSave(saved) {
    if (!saved || typeof saved !== 'object') return null
    const data = Object.assign({}, saved)
    // v1 -> v2: 床スロット拡張（6 -> 11箇所）および timeMode 追加
    if (data.v === 1) {
      const baseSlots = Array.isArray(data.slots) ? data.slots.slice() : [null, null, 'box', null, null, null]
      while (baseSlots.length < SLOTS.length) baseSlots.push(null)
      data.slots = baseSlots
      if (!data.timeMode) data.timeMode = 'auto'
      data.v = 2
    }
    if (data.v !== SAVE_VERSION) return null
    const merged = Object.assign(newState(), data)
    if (!Array.isArray(merged.slots)) merged.slots = newState().slots
    while (merged.slots.length < SLOTS.length) merged.slots.push(null)
    if (!merged.timeMode) merged.timeMode = 'auto'
    if (!FOOD_TYPES[merged.food && merged.food.type]) merged.food = { type: 'kibble', until: 0 }
    return merged
  }

  async function load() {
    try {
      const saved = await palcade.gameservice.save.get('room')
      const migrated = migrateSave(saved)
      if (migrated) S = migrated
    } catch (e) { console.warn('save.get failed', e) }
    curPeriod = prevPeriod = getPeriodAt()
    periodBlend = 1
  }
  let saveTimer = null
  function save() {
    S.lastSeen = Date.now()
    // 一時的なアニメーション用プロパティを除外してクリーンに保存
    const cleanVisits = S.visits.map((v) => ({
      cat: v.cat, slot: v.slot, spot: v.spot,
      arrivedAt: v.arrivedAt, leaveAt: v.leaveAt, petted: !!v.petted,
    }))
    const snapshot = JSON.parse(JSON.stringify(Object.assign({}, S, { visits: cleanVisits })))
    palcade.gameservice.save.set('room', snapshot).catch((e) => console.warn('save failed', e))
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 600) }

  const rnd = (a, b) => a + Math.random() * (b - a)
  const rint = (a, b) => Math.floor(rnd(a, b + 1))

  // ---------------- simulation (shared by live + offline) ----------------
  function spotsFree() {
    const list = []
    S.slots.forEach((f, si) => {
      if (!f || !FURN[f]) return
      FURN[f].spots.forEach((sp, pi) => {
        if (!S.visits.some((v) => v.slot === si && v.spot === pi)) list.push({ si, pi, f })
      })
    })
    // 備え付けの人間のベッド上ボーナススポット（slot: -1）
    if (!S.visits.some((v) => v.slot === -1)) {
      list.push({ si: -1, pi: 0, f: 'human_bed' })
    }
    return list
  }
  function foodOn(t) { return S.food.until > t }
  function currentFoodCfg() { return FOOD_TYPES[S.food.type] || FOOD_TYPES.kibble }

  function pickCat(f, si, t) {
    const period = getPeriodAt(t)
    const fcfg = foodOn(t) ? currentFoodCfg() : FOOD_TYPES.kibble
    const gourmet = foodOn(t) && (S.food.type === 'tuna' || S.food.type === 'sashimi')
    const present = new Set(S.visits.map((v) => v.cat))
    const isBed = si === -1
    const furnFav = isBed ? { shiro: 3, mofu: 3, tora: 2, saba: 2, cha: 2 } : (FURN[f] ? FURN[f].fav : {})
    const isSunnySlot = si >= 0 && SLOTS[si] && SLOTS[si].sun
    const weights = []

    for (const c of CAT_ORDER) {
      if (present.has(c)) continue
      const cd = CATS[c]
      let w = cd.base * 0.38 + (furnFav[c] || 0)

      // 時間帯による好み補正
      const tp = (cd.timePref && cd.timePref[period]) || 1
      w *= tp
      if (isSunnySlot && (period === 'morning' || period === 'day') && (c === 'cha' || c === 'shiro' || c === 'saba')) {
        w *= 1.35
      }
      if (period === 'night' && (f === 'lamp' || f === 'stove' || f === 'kotatsu')) {
        w *= 1.3
      }

      // レア猫の特別出現条件
      if (c === 'siam') {
        const hasHigh = S.slots.includes('tower') || S.slots.includes('castle')
        w = (hasHigh ? 1.1 : 0.15) * fcfg.rare * (furnFav.siam ? 1.2 : 0.4) * tp
      } else if (c === 'hoshi') {
        const nightBonus = period === 'night' ? 1.0 : (period === 'evening' ? 0.18 : 0)
        const hasStarSpot = S.slots.includes('lamp') || S.slots.includes('castle') || S.slots.includes('tower')
        w = nightBonus * (hasStarSpot ? 1.3 : 0.35) * (0.55 + fcfg.rare * 0.9) * (furnFav.hoshi ? 1.35 : 0.45)
      } else if (c === 'maneki') {
        const hasWa = S.slots.includes('chabudai') || S.slots.includes('kotatsu') || S.slots.includes('castle')
        w = (gourmet ? fcfg.rare * 0.95 : 0.08) * (hasWa ? 1.2 : 0.2) * (furnFav.maneki ? 1.4 : 0.35)
      } else if (c === 'king') {
        const kingSpot = (f === 'kotatsu' || f === 'castle')
        w = (gourmet && kingSpot) ? 1.15 * fcfg.rare : 0
      }

      if (w > 0.001) weights.push([c, w])
    }
    const sum = weights.reduce((a, b) => a + b[1], 0)
    if (!sum) return null
    let r = Math.random() * sum
    for (const [c, w] of weights) { r -= w; if (r <= 0) return c }
    return weights[weights.length - 1][0]
  }

  function catLeaves(v, live) {
    const c = CATS[v.cat]
    if (!c) return
    const love = (S.book[v.cat] && S.book[v.cat].love) || 0
    const fBonus = foodOn(Date.now()) ? currentFoodCfg().giftBonus : 0
    const amount = rint(c.gift[0], c.gift[1]) + Math.floor(love / 3) + (v.petted ? 2 : 0) + fBonus
    let gx, gy
    if (v.slot === -1) {
      gx = HUMAN_BED.approachX + rnd(-10, 10)
      gy = HUMAN_BED.approachY + rnd(-4, 8)
    } else {
      const sp = slotSpot(v.slot, v.spot), base = SLOTS[v.slot]
      gx = Math.max(30, Math.min(470, base.x + (sp.x - base.x) * 0.6 + rnd(-10, 10)))
      gy = Math.min(270, base.y + rnd(6, 12))
    }
    S.gifts.push({ x: Math.round(gx), y: Math.round(gy), amount, cat: v.cat })
    if (S.gifts.length > 28) {
      const g = S.gifts.shift(); S.gifts[0].amount += g.amount
    }
    if (live) spawnLeaving(v)
  }

  function stepSim(t, dt, live) {
    for (let i = S.visits.length - 1; i >= 0; i--) {
      const v = S.visits[i]
      if (v.leaveAt <= t || (v.slot >= 0 && !S.slots[v.slot])) {
        S.visits.splice(i, 1)
        catLeaves(v, live)
      }
    }
    if (!foodOn(t)) return 0
    const fcfg = currentFoodCfg()
    let arrived = 0
    for (const sp of spotsFree()) {
      const slotFactor = sp.si === -1 ? 0.35 : 1.0
      if (Math.random() < ARRIVE_RATE * dt * fcfg.rate * slotFactor) {
        const cat = pickCat(sp.f, sp.si, t)
        if (!cat) continue
        const c = CATS[cat]
        const v = {
          cat, slot: sp.si, spot: sp.pi,
          arrivedAt: t, leaveAt: t + rnd(c.stay[0], c.stay[1]) * 1000,
          petted: false,
        }
        initCatMotion(v)
        S.visits.push(v)
        const b = S.book[cat] || (S.book[cat] = { seen: false, visits: 0, love: 0 })
        const first = !b.seen
        b.seen = true; b.visits++; S.totalVisits++
        arrived++
        if (live) spawnArriving(v, first)
      }
    }
    return arrived
  }

  function offlineProgress() {
    const now = Date.now()
    const from = Math.max(S.lastSeen || now, now - 8 * 3600 * 1000)
    const before = S.totalVisits
    const seenBefore = new Set(CAT_ORDER.filter((c) => S.book[c] && S.book[c].seen))
    const step = 10
    let t = from
    while (t + step * 1000 <= now) { t += step * 1000; stepSim(t, step, false) }
    S.visits.forEach(initCatMotion)
    const n = S.totalVisits - before
    const newCats = CAT_ORDER.filter((c) => S.book[c] && S.book[c].seen && !seenBefore.has(c))
    return { n, away: now - (S.lastSeen || now), newCats }
  }

  // ---------------- 猫の多彩なモーション & 自律行動 ----------------
  function slotSpot(si, pi) {
    if (si === -1) {
      return { x: HUMAN_BED.x, y: HUMAN_BED.y, pose: 'sleep', front: true, fixedPose: false, high: true }
    }
    const s = SLOTS[si], f = S.slots[si]
    const sp = (f && FURN[f] && FURN[f].spots[pi]) ? FURN[f].spots[pi] : { x: 0, y: 0, pose: 'sit' }
    return {
      x: s.x + sp.x, y: s.y + sp.y,
      pose: sp.pose, front: sp.front, fixedPose: !!sp.fixedPose, high: !!sp.high,
    }
  }
  function groundEntryFor(si, pi) {
    if (si === -1) return { x: HUMAN_BED.approachX, y: HUMAN_BED.approachY }
    const sp = slotSpot(si, pi), base = SLOTS[si]
    return { x: sp.x, y: sp.y < base.y - 20 ? base.y : sp.y }
  }

  function initCatMotion(v) {
    if (v.nextAct !== undefined) return
    const sp = slotSpot(v.slot, v.spot)
    v.poseOverride = null
    v.flipDir = (Math.max(0, v.slot) + v.spot) % 2 === 1
    v.act = 'idle' // idle | groom | stretch | play | look | eat
    v.actT = 0
    v.actDur = 0
    v.nextAct = rnd(3.5, 9.0)
    v.ateOnce = false
    if (!sp.fixedPose && Math.random() < 0.25) {
      v.poseOverride = sp.pose === 'sleep' ? 'sit' : 'sleep'
    }
  }

  const walkers = [] // {cat, x, y, tx, ty, visit|null, leaving, toBowl, fromBowl, t, alpha, flip}
  const fx = [] // パーティクル・テキスト
  // 陽だまり・夜空用の環境パーティクル
  const motes = Array.from({ length: 16 }, (_, i) => ({
    x: rnd(255, 365), y: rnd(55, 245), phase: i * 1.3, sp: rnd(3, 7),
  }))

  function spawnArriving(v, first) {
    initCatMotion(v)
    const dst = groundEntryFor(v.slot, v.spot)
    // たまに左下のキャットドアからも出入りする演出！
    const useCatDoor = Math.random() < 0.28
    const sx = useCatDoor ? 84 + rnd(-4, 4) : ENTRANCE.x + rnd(-10, 10)
    const sy = useCatDoor ? 276 : ENTRANCE.y + 10
    walkers.push({
      cat: v.cat, x: sx, y: sy, tx: dst.x, ty: dst.y,
      visit: v, leaving: false, t: 0, alpha: 0,
    })
    v.walking = true
    if (started) {
      sfx(Math.random() < 0.5 ? 'meow1' : 'meow2', 0.55, rnd(0.92, 1.1))
      if (first) {
        setTimeout(() => { sfx('jingle', 0.8); toast(text.t('newCat', { name: text.t('c_' + v.cat) }), `assets/sprites/cat_${v.cat}_icon.png`) }, 400)
      }
      onb(5, 'First cat arrived')
    }
  }
  function spawnLeaving(v) {
    const src = groundEntryFor(v.slot, v.spot)
    const sx = v.atBowl ? v.bowlX : src.x
    const sy = v.atBowl ? v.bowlY : src.y
    const useCatDoor = Math.random() < 0.28
    const tx = useCatDoor ? 84 + rnd(-4, 4) : ENTRANCE.x + rnd(-10, 10)
    const ty = useCatDoor ? 278 : ENTRANCE.y + 14
    walkers.push({ cat: v.cat, x: sx, y: sy, tx, ty, visit: null, leaving: true, t: 0, alpha: 1 })
  }

  // 滞在中の猫が自律的にアクションを起こす更新処理
  function updateCatBehaviors(dt) {
    const nowMs = Date.now()
    const period = getPeriodAt(nowMs)
    for (const v of S.visits) {
      initCatMotion(v)
      if (v.walking) continue

      // お食事中の処理
      if (v.act === 'eat') {
        v.actT += dt
        if (Math.random() < dt * 4.5) {
          fx.push({ type: 'crumb', x: BOWL.x + rnd(-6, 6), y: BOWL.y - 8, vx: rnd(-16, 16), vy: rnd(-24, -10), t: 0, life: 0.45 })
        }
        if (v.actT >= v.actDur) {
          v.act = 'idle'; v.actT = 0; v.atBowl = false
          floatText(v.bowlX, v.bowlY - 26, '♪', '#ffd166')
          const dst = groundEntryFor(v.slot, v.spot)
          v.walking = true
          walkers.push({ cat: v.cat, x: v.bowlX, y: v.bowlY, tx: dst.x, ty: dst.y, visit: v, leaving: false, fromBowl: true, t: 0.4, alpha: 1 })
          v.nextAct = rnd(6, 13)
        }
        continue
      }

      if (v.act !== 'idle') {
        v.actT += dt
        if (v.act === 'play' && !v.playedPop && v.actT > 0.22) {
          v.playedPop = true
          if (v.slot >= 0) pops[v.slot] = 0
          const sp = slotSpot(v.slot, v.spot)
          sparkles(sp.x + (v.flipDir ? -8 : 8), sp.y - 12, 5)
        }
        if (v.actT >= v.actDur) {
          if (v.act === 'stretch') {
            const sp = slotSpot(v.slot, v.spot)
            if (!sp.fixedPose) {
              const curP = v.poseOverride || sp.pose
              v.poseOverride = curP === 'sleep' ? 'sit' : 'sleep'
            }
          }
          v.act = 'idle'; v.actT = 0
          v.nextAct = rnd(4.5, 11.0)
        }
        continue
      }

      v.nextAct -= dt
      if (v.nextAct > 0) continue

      const sp = slotSpot(v.slot, v.spot)
      const curPose = v.poseOverride || sp.pose
      const furnKey = v.slot >= 0 ? S.slots[v.slot] : null
      const fInfo = furnKey ? FURN[furnKey] : null

      // 1. ごはん皿へ食べに行く（高すぎないスポットにいて、まだ食べておらず、お皿が空いているとき）
      const bowlBusy = S.visits.filter((o) => o.atBowl || walkers.some((w) => w.visit === o && w.toBowl)).length
      if (!v.ateOnce && !sp.high && foodOn(nowMs) && bowlBusy < 2 && v.leaveAt - nowMs > 18000 && Math.random() < 0.28) {
        v.ateOnce = true
        const side = bowlBusy === 0 ? -1 : 1
        v.bowlX = BOWL.x + side * 20
        v.bowlY = BOWL.y + 1
        const src = groundEntryFor(v.slot, v.spot)
        v.walking = true
        walkers.push({
          cat: v.cat, x: src.x, y: src.y, tx: v.bowlX, ty: v.bowlY,
          visit: v, leaving: false, toBowl: true, t: 0.4, alpha: 1,
        })
        continue
      }

      // 2. 別の空き家具・ベッドへ気まぐれお引っ越し散歩
      if (!sp.high && v.leaveAt - nowMs > 25000 && Math.random() < 0.12) {
        const free = spotsFree().filter((cand) => cand.si === -1 || !FURN[cand.f].spots[cand.pi].high)
        if (free.length) {
          const pick = free[rint(0, free.length - 1)]
          const src = groundEntryFor(v.slot, v.spot)
          v.slot = pick.si; v.spot = pick.pi; v.poseOverride = null
          const dst = groundEntryFor(v.slot, v.spot)
          v.walking = true
          walkers.push({ cat: v.cat, x: src.x, y: src.y, tx: dst.x, ty: dst.y, visit: v, leaving: false, fromBowl: true, t: 0.4, alpha: 1 })
          v.nextAct = rnd(6, 12)
          continue
        }
      }

      // 3. 近くの猫とごあいさつアイコンタクト
      const neighbor = S.visits.find((o) => o !== v && !o.walking && !o.atBowl && Math.hypot(slotSpot(o.slot, o.spot).x - sp.x, slotSpot(o.slot, o.spot).y - sp.y) < 75)
      if (neighbor && curPose === 'sit' && Math.random() < 0.22) {
        const nsp = slotSpot(neighbor.slot, neighbor.spot)
        v.flipDir = nsp.x < sp.x
        neighbor.flipDir = sp.x < nsp.x
        v.act = 'look'; v.actT = 0; v.actDur = 1.2
        floatText(sp.x, sp.y - 30, '♪', '#ffd166')
        if (Math.random() < 0.5) hearts((sp.x + nsp.x) / 2, Math.min(sp.y, nsp.y) - 18, 2)
        continue
      }

      // 4. おもちゃ・爪とぎでじゃれる！
      const playBias = period === 'evening' || period === 'morning' ? 0.42 : 0.28
      if (fInfo && fInfo.play && curPose === 'sit' && Math.random() < playBias) {
        v.act = 'play'; v.actT = 0; v.actDur = 0.85; v.playedPop = false
        if (v.slot >= 0) v.flipDir = sp.x > SLOTS[v.slot].x
        continue
      }

      // 5. 毛づくろい / キョロキョロ / ぐーっと背伸びしてポーズ切り替え
      const roll = Math.random()
      if (curPose === 'sit' && roll < 0.36) {
        v.act = 'groom'; v.actT = 0; v.actDur = 1.5
        floatText(sp.x + rnd(-5, 5), sp.y - 28, '♪', '#fff6c0')
      } else if (curPose === 'sit' && roll < 0.68) {
        v.flipDir = !v.flipDir
        v.act = 'look'; v.actT = 0; v.actDur = 0.9
      } else if (!sp.fixedPose) {
        // 夜や昼は眠りやすく、朝や夕は起きやすい
        const wantSleep = period === 'night' || period === 'day'
        if ((curPose === 'sit' && (wantSleep || Math.random() < 0.55)) || (curPose === 'sleep' && (!wantSleep || Math.random() < 0.4))) {
          v.act = 'stretch'; v.actT = 0; v.actDur = 0.95
        } else {
          v.nextAct = rnd(5, 10)
        }
      } else {
        v.nextAct = rnd(5, 10)
      }
    }
  }

  function floatText(x, y, str, color) { fx.push({ type: 'text', x, y, str, color, t: 0, life: 1.2 }) }
  function hearts(x, y, count = 4) { for (let i = 0; i < count; i++) fx.push({ type: 'heart', x: x + rnd(-8, 8), y: y - rnd(0, 8), vx: rnd(-8, 8), vy: rnd(-30, -18), t: -i * 0.08, life: 1.1 }) }
  function sparkles(x, y, n = 8) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = rnd(20, 50); fx.push({ type: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 10, t: 0, life: rnd(0.4, 0.8) }) } }
  function dust(x, y) { for (let i = 0; i < 10; i++) { const a = Math.random() * Math.PI; fx.push({ type: 'dust', x: x + rnd(-14, 14), y, vx: Math.cos(a) * rnd(10, 30) * (Math.random() < .5 ? -1 : 1), vy: -rnd(4, 14), t: 0, life: rnd(0.4, 0.7) }) } }

  const pops = {} // slot -> t
  let shake = 0

  // ---------------- UI ----------------
  let mode = 'idle' // idle | place
  let placing = null

  function updateTimeHud() {
    const p = getPeriodAt()
    if (p !== curPeriod) {
      prevPeriod = curPeriod
      curPeriod = p
      periodBlend = 0
    }
    const curName = text.t('t_' + p)
    $('timeIcon').textContent = TIME_ICONS[p]
    $('timeLabel').textContent = S.timeMode === 'auto' ? text.t('timeBtnAuto', { cur: curName }) : curName
  }

  function renderText() {
    document.documentElement.lang = text.locale
    document.title = text.t('title')
    $('logo').textContent = text.t('title')
    $('subtitle').textContent = text.t('subtitle')
    $('startBtn').textContent = $('startBtn').disabled ? text.t('loading') : text.t('start')
    $('controls').textContent = text.t('controls')
    $('foodLabel').textContent = text.t('food')
    $('bookLabel').textContent = text.t('book')
    $('muteIcon').textContent = muted ? '🔇' : '🔊'
    $('muteLabel').textContent = muted ? text.t('soundOff') : text.t('soundOn')
    $('langSel').value = text.locale; $('langSel2').value = text.locale
    updateTimeHud()
    renderShop(); renderHint()
    if (modalRender) modalRender()
    hidePopup()
  }

  function renderShop() {
    const shop = $('shop')
    $('barTitle').innerHTML = ''
    const placedCnt = S.slots.filter(Boolean).length
    const a = document.createElement('span')
    a.textContent = text.t('shopTitle', { placed: placedCnt, slots: SLOTS.length, owned: S.owned.length, total: FURN_ORDER.length })
    const b = document.createElement('span'); b.textContent = text.t('shopHint')
    $('barTitle').append(a, b)
    shop.innerHTML = ''
    for (const f of FURN_ORDER) {
      const owned = S.owned.includes(f), placed = S.slots.includes(f)
      const el = document.createElement('div')
      el.className = 'item' + (placed ? ' placed' : '') + (!owned && S.fish < FURN[f].cost ? ' poor' : '') + (placing === f ? ' sel' : '')
      if (FURN[f].spots.length > 1) {
        const badge = document.createElement('div')
        badge.className = 'spotsBadge'
        badge.textContent = '🐾×' + FURN[f].spots.length
        el.append(badge)
      }
      const pic = document.createElement('div'); pic.className = 'pic'
      const im = document.createElement('img'); im.src = `assets/sprites/f_${f}.png`; im.alt = ''
      const natH = img['sprites/f_' + f] && img['sprites/f_' + f].height > 1 ? img['sprites/f_' + f].height : 40
      im.style.height = Math.min(44, natH) + 'px'
      pic.append(im)
      const nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = text.t('f_' + f)
      const pr = document.createElement('div'); pr.className = 'pr'
      if (owned) { pr.textContent = placed ? text.t('placed') : text.t('owned') } else {
        const fi = document.createElement('img'); fi.src = 'assets/sprites/icon_fish.png'
        const sp = document.createElement('span'); sp.textContent = FURN[f].cost
        pr.append(fi, sp)
      }
      el.append(pic, nm, pr)
      el.onclick = () => onShopItem(f)
      shop.append(el)
    }
  }
  // PCのマウスホイールでショップバーを横スクロール可能にする
  $('shop').addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      $('shop').scrollLeft += e.deltaY
      e.preventDefault()
    }
  }, { passive: false })

  function renderHint() {
    let h = ''
    if (mode === 'place') h = text.t('hintPlace')
    else if (!foodOn(Date.now())) h = text.t('hintFood')
    else if (S.gifts.length) h = text.t('hintGift')
    else if (S.slots.filter(Boolean).length <= 1 && S.owned.length <= 1) h = text.t('hintFirst')
    else if (!S.visits.length) h = text.t('hintWait')
    if ($('hint').textContent !== h) $('hint').textContent = h
  }
  function updateFish(bump) {
    $('fishCount').textContent = S.fish
    if (bump) { const el = $('fishBox'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump') }
  }
  function updateFood() {
    const now = Date.now()
    const fcfg = currentFoodCfg()
    const left = Math.max(0, S.food.until - now)
    const g = $('foodGauge')
    g.style.width = Math.min(100, left / fcfg.ms * 100) + '%'
    g.classList.toggle('tuna', S.food.type === 'tuna')
    g.classList.toggle('sashimi', S.food.type === 'sashimi')
  }
  let toastTimer = null
  function toast(msg, icon) {
    const t = $('toast'); t.innerHTML = ''
    if (icon) { const im = document.createElement('img'); im.src = icon; t.append(im) }
    const s = document.createElement('span'); s.textContent = msg; t.append(s)
    t.classList.remove('hidden'); t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 2600)
  }

  let shopSession = null
  function onShopItem(f) {
    sfx('click', 0.6)
    hidePopup()
    if (placing === f) { cancelPlace(); return }
    if (!S.owned.includes(f)) {
      if (S.fish < FURN[f].cost) { toast(text.t('notEnough')); shakeEl($('fishBox')); return }
      S.fish -= FURN[f].cost; S.owned.push(f); updateFish(true)
      sfx('coin', 0.7, 0.8)
      toast(text.t('bought', { name: text.t('f_' + f) }), `assets/sprites/f_${f}.png`)
      try { shopSession = crypto.randomUUID(); analytics && analytics.logFunnelStep('Shop', shopSession, 1, 'Bought item') } catch (e) {}
      saveSoon()
    }
    mode = 'place'; placing = f
    renderShop(); renderHint()
  }
  function cancelPlace() { mode = 'idle'; placing = null; renderShop(); renderHint() }
  function shakeEl(el) { el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 250, easing: 'ease-out' }) }

  function placeAt(si) {
    const f = placing
    const prev = S.slots.indexOf(f)
    if (prev >= 0) S.slots[prev] = null
    for (let i = S.visits.length - 1; i >= 0; i--) {
      const v = S.visits[i]
      if (v.slot === si || v.slot === prev) { S.visits.splice(i, 1); catLeaves(v, true) }
    }
    S.slots[si] = f
    pops[si] = 0; shake = 0.15
    dust(SLOTS[si].x, SLOTS[si].y)
    sfx('place', 0.8)
    mode = 'idle'; placing = null
    onb(4, 'First furniture placed')
    try { shopSession && analytics && analytics.logFunnelStep('Shop', shopSession, 2, 'Placed item') } catch (e) {}
    renderShop(); renderHint(); saveSoon()
  }

  // popups
  function showPopupScreen(px, py, titleStr, buttons) {
    const p = $('popup'); p.innerHTML = ''
    const t = document.createElement('div'); t.className = 'ptitle'; t.textContent = titleStr; p.append(t)
    for (const b of buttons) {
      const el = document.createElement('button')
      if (b.active) el.classList.add('activeOpt')
      const sp = document.createElement('span'); sp.textContent = b.label; el.append(sp)
      if (b.cost) {
        const r = document.createElement('span')
        const im = document.createElement('img'); im.src = 'assets/sprites/icon_fish.png'
        r.append(im, document.createTextNode(String(b.cost)))
        r.style.display = 'flex'; r.style.alignItems = 'center'; el.append(r)
      }
      el.disabled = !!b.disabled
      el.onclick = (e) => { e.stopPropagation(); sfx('click', 0.6); hidePopup(); b.fn() }
      p.append(el)
    }
    p.classList.remove('hidden')
    const r = p.getBoundingClientRect()
    p.style.left = Math.max(6, Math.min(window.innerWidth - r.width - 6, px - r.width / 2)) + 'px'
    p.style.top = Math.max(52, Math.min(window.innerHeight - r.height - 120, py)) + 'px'
  }
  function showPopup(lx, ly, titleStr, buttons) {
    const px = offX + lx * scale, py = offY + ly * scale
    showPopupScreen(px, py - 150, titleStr, buttons)
  }
  function hidePopup() { $('popup').classList.add('hidden') }

  function setTimeMode(m) {
    S.timeMode = m
    updateTimeHud()
    saveSoon()
  }
  function openTimeMenu() {
    const rect = $('timeBtn').getBoundingClientRect()
    const realCur = text.t('t_' + realPeriodAt(Date.now()))
    showPopupScreen(rect.left + rect.width / 2, rect.bottom + 8, text.t('timeTitle'), [
      { label: '🕒 ' + text.t('timeAuto', { cur: realCur }), active: S.timeMode === 'auto', fn: () => setTimeMode('auto') },
      { label: '🌅 ' + text.t('opt_morning'), active: S.timeMode === 'morning', fn: () => setTimeMode('morning') },
      { label: '☀️ ' + text.t('opt_day'),     active: S.timeMode === 'day',     fn: () => setTimeMode('day') },
      { label: '🌇 ' + text.t('opt_evening'), active: S.timeMode === 'evening', fn: () => setTimeMode('evening') },
      { label: '🌙 ' + text.t('opt_night'),   active: S.timeMode === 'night',   fn: () => setTimeMode('night') },
    ])
  }

  function fillFood(type) {
    const cfg = FOOD_TYPES[type] || FOOD_TYPES.kibble
    if (cfg.cost > 0) {
      if (S.fish < cfg.cost) { toast(text.t('notEnough')); shakeEl($('fishBox')); return }
      S.fish -= cfg.cost; updateFish(true)
    }
    S.food = { type, until: Date.now() + cfg.ms }
    sfx('food', 0.9)
    sparkles(BOWL.x, BOWL.y - 10, type === 'sashimi' ? 16 : 10)
    updateFood(); renderHint(); saveSoon()
    onb(3, 'Filled food')
  }

  // modal
  let modalRender = null
  function openModal(render) { modalRender = render; $('modal').classList.remove('hidden'); render() }
  function closeModal() { modalRender = null; $('modal').classList.add('hidden') }
  $('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') { sfx('click', 0.6); closeModal() } })
  function openBook() {
    onb(7, 'Opened cat book')
    openModal(() => {
      const box = $('modalInner'); box.innerHTML = ''
      const seen = CAT_ORDER.filter((c) => S.book[c] && S.book[c].seen).length
      const h = document.createElement('h2'); h.textContent = text.t('bookTitle', { n: seen, total: CAT_ORDER.length }); box.append(h)
      const grid = document.createElement('div'); grid.className = 'book'
      for (const c of CAT_ORDER) {
        const b = S.book[c]
        const card = document.createElement('div'); card.className = 'card' + (b && b.seen ? '' : ' unknown')
        const im = document.createElement('img'); im.src = `assets/sprites/cat_${c}_icon.png`; im.alt = ''
        const nm = document.createElement('div'); nm.className = 'cn'; nm.textContent = b && b.seen ? text.t('c_' + c) : text.t('unknown')
        const ds = document.createElement('div'); ds.className = 'cs'; ds.textContent = b && b.seen ? text.t('d_' + c) : text.t('h_' + c)
        card.append(im, nm, ds)
        if (b && b.seen) {
          const lv = document.createElement('div'); lv.className = 'love'
          const hCnt = Math.min(5, Math.floor(b.love / 3))
          lv.textContent = '♥'.repeat(hCnt) + '♡'.repeat(5 - hCnt)
          const vs = document.createElement('div'); vs.className = 'cs'; vs.style.minHeight = '0'; vs.textContent = text.t('visits', { n: b.visits })
          card.append(lv, vs)
        }
        grid.append(card)
      }
      box.append(grid)
      const c = document.createElement('div'); c.className = 'center'
      const btn = document.createElement('button'); btn.className = 'bigBtn'; btn.textContent = text.t('close')
      btn.onclick = () => { sfx('click', 0.6); closeModal() }
      c.append(btn); box.append(c)
    })
  }
  function openWelcome(res) {
    openModal(() => {
      const box = $('modalInner'); box.innerHTML = ''
      const h = document.createElement('h2'); h.textContent = text.t('welcomeTitle'); box.append(h)
      const p = document.createElement('p'); p.textContent = res.n ? text.t('welcomeBody', { n: res.n }) : text.t('welcomeNone'); box.append(p)
      const cats = new Set(S.gifts.map((g) => g.cat).concat(S.visits.map((v) => v.cat)))
      if (cats.size) {
        const wc = document.createElement('div'); wc.className = 'welcomeCats'
        for (const c of cats) {
          if (!CATS[c]) continue
          const im = document.createElement('img'); im.src = `assets/sprites/cat_${c}_icon.png`; wc.append(im)
        }
        box.append(wc)
      }
      if (!foodOn(Date.now())) { const p2 = document.createElement('p'); p2.textContent = text.t('welcomeFood'); box.append(p2) }
      const c = document.createElement('div'); c.className = 'center'
      const btn = document.createElement('button'); btn.className = 'bigBtn'; btn.textContent = text.t('ok')
      btn.onclick = () => { sfx('click', 0.6); closeModal() }
      c.append(btn); box.append(c)
    })
  }

  $('timeBtn').onclick = (e) => {
    e.stopPropagation()
    sfx('click', 0.6)
    if (!$('popup').classList.contains('hidden')) { hidePopup(); return }
    openTimeMenu()
  }
  $('bookBtn').onclick = () => { sfx('click', 0.6); hidePopup(); openBook() }
  $('muteBtn').onclick = () => { setMuted(!muted); S.muted = muted; sfx('click', 0.6); saveSoon() }
  const onLang = (e) => { text.setLocale(e.target.value) }
  $('langSel').onchange = onLang; $('langSel2').onchange = onLang
  $('langSel').addEventListener('click', (e) => e.stopPropagation())
  text.onChange(renderText)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') { if (started) { setMuted(!muted); S.muted = muted; saveSoon() } }
    if (e.key === 't' || e.key === 'T') {
      if (started) {
        const modes = ['auto', ...TIME_PERIODS]
        const nx = modes[(modes.indexOf(S.timeMode) + 1) % modes.length]
        setTimeMode(nx); sfx('click', 0.5)
      }
    }
    if (e.key === 'Escape') { if (mode === 'place') cancelPlace(); hidePopup(); if (modalRender) closeModal() }
  })

  // ---------------- input on canvas ----------------
  function toLogical(e) {
    const r = canvas.getBoundingClientRect()
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }
  }
  function activePoseOf(v, sp) {
    if (v.atBowl) return 'sit'
    return v.poseOverride || sp.pose
  }
  function catScreenBox(v) {
    const sp = slotSpot(v.slot, v.spot)
    const pose = activePoseOf(v, sp)
    const cx = v.atBowl ? v.bowlX : sp.x
    const cy = v.atBowl ? v.bowlY : sp.y
    const im = img[`sprites/cat_${v.cat}_${pose}`]
    return { x: cx - im.width / 2, y: cy - im.height, w: im.width, h: im.height, cx, cy, sp, pose }
  }
  canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); if (mode === 'place') cancelPlace() })
  canvas.addEventListener('pointerdown', (e) => {
    if (!started || modalRender) return
    if (e.button === 2) return
    const p = toLogical(e)
    hidePopup()
    if (mode === 'place') {
      let best = -1, bd = 1e9
      SLOTS.forEach((s, i) => { const d = Math.hypot(s.x - p.x, (s.y - 8) - p.y); if (d < bd) { bd = d; best = i } })
      if (bd < 34) placeAt(best)
      else cancelPlace()
      return
    }
    // にぼし回収
    for (let i = S.gifts.length - 1; i >= 0; i--) {
      const g = S.gifts[i]
      if (Math.hypot(g.x - p.x, g.y - 3 - p.y) < 14) { collectGift(i); return }
    }
    // ねこをなでる（手前の猫を優先、歩いている猫もタップでなでられる！）
    const sorted = S.visits.filter((v) => !v.walking).map((v) => ({ v, b: catScreenBox(v) })).sort((a, b) => b.b.cy - a.b.cy)
    for (const { v, b } of sorted) {
      if (p.x >= b.x - 3 && p.x <= b.x + b.w + 3 && p.y >= b.y - 3 && p.y <= b.y + b.h + 3) { petCat(v, b); return }
    }
    for (const w of walkers) {
      if (!w.visit) continue
      const im = img[`sprites/cat_${w.cat}_walk`]
      if (p.x >= w.x - im.width / 2 - 3 && p.x <= w.x + im.width / 2 + 3 && p.y >= w.y - im.height - 3 && p.y <= w.y + 3) {
        petCat(w.visit, { cx: w.x, y: w.y - im.height }); return
      }
    }
    // ごはん皿
    if (Math.abs(p.x - BOWL.x) < 22 && p.y > BOWL.y - 28 && p.y < BOWL.y + 6) {
      sfx('click', 0.6)
      showPopup(BOWL.x, BOWL.y - 24, text.t('foodTitle'), [
        { label: text.t('kibble'), fn: () => fillFood('kibble') },
        { label: text.t('tuna'), cost: FOOD_TYPES.tuna.cost, disabled: S.fish < FOOD_TYPES.tuna.cost, fn: () => fillFood('tuna') },
        { label: text.t('sashimi'), cost: FOOD_TYPES.sashimi.cost, disabled: S.fish < FOOD_TYPES.sashimi.cost, fn: () => fillFood('sashimi') },
      ])
      return
    }
    // 設置済み家具（手前のスロットから優先判定）
    const slotIndices = SLOTS.map((_, i) => i).sort((a, b) => SLOTS[b].y - SLOTS[a].y)
    for (const si of slotIndices) {
      const f = S.slots[si]; if (!f || !FURN[f]) continue
      const im = img['sprites/f_' + f], s = SLOTS[si]
      if (p.x >= s.x - im.width / 2 && p.x <= s.x + im.width / 2 && p.y >= s.y - im.height && p.y <= s.y + 3) {
        sfx('click', 0.6)
        showPopup(s.x, s.y - im.height, text.t('f_' + f), [
          { label: text.t('move'), fn: () => { mode = 'place'; placing = f; renderShop(); renderHint() } },
          { label: text.t('store'), fn: () => storeFurniture(si) },
        ])
        return
      }
    }
  })

  function storeFurniture(si) {
    for (let i = S.visits.length - 1; i >= 0; i--) {
      const v = S.visits[i]
      if (v.slot === si) { S.visits.splice(i, 1); catLeaves(v, true) }
    }
    dust(SLOTS[si].x, SLOTS[si].y)
    S.slots[si] = null; sfx('place', 0.5, 1.2)
    renderShop(); renderHint(); saveSoon()
  }
  function collectGift(i) {
    const g = S.gifts.splice(i, 1)[0]
    S.fish += g.amount; updateFish(true)
    sfx('coin', 0.75, rnd(0.95, 1.08))
    sparkles(g.x, g.y - 4, 10)
    floatText(g.x, g.y - 10, '+' + g.amount, '#ffd166')
    onb(6, 'First gift collected')
    renderShop(); renderHint(); saveSoon()
    palcade.gameservice.scores.submit(S.totalVisits).catch(() => {})
  }
  function petCat(v, b) {
    const book = S.book[v.cat]
    const now = performance.now()
    v.squash = now
    v.petCount = (v.petCount || 0) + 1
    hearts(b.cx, b.y, v.petCount % 3 === 0 ? 6 : 4)
    sfx('purr', 0.6, rnd(0.95, 1.05))
    if (Math.random() < 0.45) sfx(Math.random() < 0.5 ? 'meow1' : 'meow2', 0.42, rnd(1, 1.16))
    if (!v.petted) {
      v.petted = true
      if (book) book.love++
      floatText(b.cx, b.y - 6, '♥', '#f27a9a')
    } else if (v.petCount % 3 === 0) {
      floatText(b.cx, b.y - 8, '♪', '#ffd166')
    }
    saveSoon()
  }

  // ---------------- render ----------------
  function drawImg(im, x, y, flip, sx = 1, sy = 1, rot = 0) {
    ctx.save()
    ctx.translate(Math.round(x), Math.round(y))
    if (rot) ctx.rotate(rot)
    ctx.scale(flip ? -sx : sx, sy)
    ctx.drawImage(im, -Math.round(im.width / 2), -im.height)
    ctx.restore()
  }
  function shadow(x, y, w, alpha = 0.28) {
    ctx.fillStyle = `rgba(45,24,12,${alpha})`
    ctx.beginPath(); ctx.ellipse(Math.round(x), Math.round(y), w, w * 0.35, 0, 0, Math.PI * 2); ctx.fill()
  }
  function drawLightHalo(x, y, r, col, alpha) {
    if (alpha <= 0.005) return
    const g = ctx.createRadialGradient(x, y, 2, x, y, r)
    g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${alpha})`)
    g.addColorStop(0.5, `rgba(${col[0]},${col[1]},${col[2]},${alpha * 0.38})`)
    g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`)
    ctx.fillStyle = g
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }

  let last = performance.now(), simAcc = 0, uiAcc = 0, saveAcc = 0, steamAcc = 0, clock = 0
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; clock += dt
    if (periodBlend < 1) periodBlend = Math.min(1, periodBlend + dt * 1.15)

    if (started) {
      simAcc += dt
      if (simAcc >= 0.5) { stepSim(Date.now(), simAcc, true); simAcc = 0 }
      updateCatBehaviors(dt)
      uiAcc += dt
      if (uiAcc > 1) { uiAcc = 0; updateFood(); updateTimeHud(); renderHint() }
      saveAcc += dt
      if (saveAcc > 15) { saveAcc = 0; save() }
      // ストーブのやかんから湯気がぽっぽっと出る演出
      steamAcc += dt
      if (steamAcc > 0.75) {
        steamAcc = 0
        S.slots.forEach((f, si) => {
          if (f === 'stove' && Math.random() < 0.65) {
            const s = SLOTS[si]
            fx.push({ type: 'steam', x: s.x + 11 + rnd(-2, 2), y: s.y - 54, vx: rnd(-3, 5), vy: rnd(-14, -9), t: 0, life: rnd(0.9, 1.4) })
          }
        })
      }
    }

    // 歩行中の猫の移動処理
    for (let i = walkers.length - 1; i >= 0; i--) {
      const w = walkers[i]; w.t += dt
      const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy)
      const sp = 38
      w.alpha = w.leaving ? Math.min(1, Math.max(0, d / 18)) : (w.toBowl || w.fromBowl ? 1 : Math.min(1, w.t * 3))
      if (d < 1.6) {
        walkers.splice(i, 1)
        if (w.visit) {
          w.visit.walking = false
          w.visit.squash = performance.now()
          if (w.toBowl) {
            w.visit.atBowl = true
            w.visit.flipDir = w.visit.bowlX > BOWL.x
            w.visit.act = 'eat'; w.visit.actT = 0; w.visit.actDur = rnd(3.2, 4.8)
          }
        }
      } else {
        w.x += dx / d * Math.min(d, sp * dt)
        w.y += dy / d * Math.min(d, sp * dt)
        w.flip = dx < 0
      }
      if (w.visit && !S.visits.includes(w.visit)) walkers.splice(i, 1)
    }

    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.imageSmoothingEnabled = false
    let sx = 0, sy = 0
    if (shake > 0) { shake -= dt; sx = Math.round(rnd(-1, 1)); sy = Math.round(rnd(-1, 1)) }
    ctx.translate(sx, sy)

    // 1. 時間帯に応じた部屋背景の描画（切り替え時はなめらかにクロスフェード）
    const curRoom = img[ROOM_IMG_KEY[curPeriod]] || img.room
    if (periodBlend < 1 && prevPeriod !== curPeriod) {
      const prevRoom = img[ROOM_IMG_KEY[prevPeriod]] || img.room
      ctx.drawImage(prevRoom, 0, 0, W, H)
      ctx.globalAlpha = periodBlend
      ctx.drawImage(curRoom, 0, 0, W, H)
      ctx.globalAlpha = 1
    } else {
      ctx.drawImage(curRoom, 0, 0, W, H)
    }

    // 夜の窓の外できらめく星のアニメーション
    if (curPeriod === 'night') {
      const stars = [[266, 4], [285, 3], [303, 6], [309, 11], [269, 12], [301, 22]]
      stars.forEach(([stx, sty], idx) => {
        const tw = 0.35 + 0.65 * Math.max(0, Math.sin(clock * 2.6 + idx * 1.9))
        ctx.fillStyle = `rgba(255,250,210,${tw * periodBlend})`
        ctx.fillRect(stx, sty, 1, 1)
      })
    }

    // 2. Yソート描画オブジェクトリスト
    const list = []
    S.slots.forEach((f, si) => {
      const s = SLOTS[si]
      if (f && FURN[f]) {
        let p = pops[si]
        let scx = 1, scy = 1
        if (p !== undefined) {
          pops[si] = p + dt; p = pops[si]
          const e = Math.min(1, p / 0.35)
          const o = Math.sin(e * Math.PI * 2.2) * (1 - e) * 0.32
          scx = 1 - o * 0.6; scy = 1 + o
          if (p > 0.4) delete pops[si]
        }
        const fDef = FURN[f]
        // ラグ（flat家具）は床に密着させて猫や歩行者の下に描画する
        const sortY = fDef.flat ? 40 + s.y * 0.01 : s.y
        list.push({
          y: sortY,
          draw: () => {
            if (!fDef.flat) shadow(s.x, s.y - 1, img['sprites/f_' + f].width * 0.42)
            drawImg(img['sprites/f_' + f], s.x, s.y, false, scx, scy)
          },
        })
      }
    })

    if (mode === 'place') {
      SLOTS.forEach((s, i) => list.push({
        y: 999,
        draw: () => {
          const pulse = 1 + Math.sin(clock * 6 + i) * 0.12
          ctx.strokeStyle = S.slots[i] ? 'rgba(255,209,102,0.92)' : 'rgba(255,255,255,0.95)'
          ctx.lineWidth = 2
          ctx.beginPath(); ctx.ellipse(s.x, s.y - 2, 16 * pulse, 6.5 * pulse, 0, 0, Math.PI * 2); ctx.stroke()
          ctx.fillStyle = S.slots[i] ? 'rgba(255,209,102,0.18)' : 'rgba(255,255,255,0.2)'
          ctx.fill()
        },
      }))
    }

    // ごはん皿
    const bowlKey = foodOn(Date.now()) ? currentFoodCfg().bowl : 'bowl_empty'
    list.push({
      y: BOWL.y,
      draw: () => {
        drawImg(img['sprites/' + bowlKey], BOWL.x, BOWL.y)
        if (!foodOn(Date.now()) && started) {
          const bob = Math.round(Math.sin(clock * 4) * 2)
          ctx.fillStyle = '#26305a'; ctx.fillRect(BOWL.x - 5, BOWL.y - 40 + bob, 10, 11)
          ctx.fillStyle = '#ffd166'; ctx.fillRect(BOWL.x - 4, BOWL.y - 39 + bob, 8, 9)
          ctx.fillStyle = '#26305a'; ctx.fillRect(BOWL.x - 1, BOWL.y - 38 + bob, 2, 5); ctx.fillRect(BOWL.x - 1, BOWL.y - 32 + bob, 2, 1)
        }
      },
    })

    // にぼしギフト
    S.gifts.forEach((g, gi) => list.push({
      y: g.y - 0.5,
      draw: () => {
        const bob = Math.round(Math.sin(clock * 3 + gi) * 1)
        shadow(g.x, g.y, 5)
        drawImg(img['sprites/icon_fish_s'], g.x, g.y - 1 + bob)
        if (Math.sin(clock * 2.3 + gi * 1.7) > 0.92) {
          ctx.fillStyle = '#fff'
          ctx.fillRect(g.x + 4, g.y - 9 + bob, 1, 3)
          ctx.fillRect(g.x + 3, g.y - 8 + bob, 3, 1)
        }
      },
    }))

    // くつろぎ・アクション中の猫たち
    for (const v of S.visits) {
      if (v.walking) continue
      initCatMotion(v)
      const sp = slotSpot(v.slot, v.spot)
      const pose = activePoseOf(v, sp)
      const im = img[`sprites/cat_${v.cat}_${pose}`]
      const baseY = v.slot === -1 ? HUMAN_BED.y : SLOTS[v.slot].y
      const drawX = v.atBowl ? v.bowlX : sp.x
      const drawY = v.atBowl ? v.bowlY : sp.y
      const sortY = v.atBowl ? BOWL.y + 0.6 : (sp.front ? baseY + 0.5 + v.spot * 0.1 : sp.y)

      let scx = 1, scy = 1, offDx = 0, offDy = 0, rot = 0
      const phase = (v.arrivedAt % 10000) * 0.001

      if (pose === 'sleep') {
        scy = 1 + Math.sin(clock * 2.1 + phase) * 0.038
        scx = 1 - Math.sin(clock * 2.1 + phase) * 0.018
      } else {
        // おすわり時の自然な呼吸＋耳・首の微細な揺れ
        scy = 1 + Math.sin(clock * 2.8 + phase) * 0.022
        if (Math.sin(clock * 0.75 + phase * 3) > 0.93) {
          rot = Math.sin(clock * 5 + phase) * 0.055 // ときどき首をコテンとかしげる
        }
      }

      // アクション別モーション変形
      if (v.act === 'groom') {
        const gt = v.actT * 11
        scy = 0.94 + Math.abs(Math.sin(gt)) * 0.09
        scx = 1.04 - Math.abs(Math.sin(gt)) * 0.05
        rot = Math.sin(gt * 0.5) * 0.09
      } else if (v.act === 'stretch') {
        const u = v.actT / Math.max(0.1, v.actDur)
        if (u < 0.55) {
          const e = Math.sin((u / 0.55) * Math.PI * 0.5)
          scx = 0.86; scy = 1 + e * 0.24
        } else {
          const e = Math.sin(((u - 0.55) / 0.45) * Math.PI)
          scx = 1 + e * 0.16; scy = 1 - e * 0.14
        }
      } else if (v.act === 'play') {
        const u = v.actT / Math.max(0.1, v.actDur)
        const dir = v.flipDir ? -1 : 1
        if (u < 0.25) {
          // 飛びつき前のため（アンティシペーション）
          scx = 1.16; scy = 0.84
        } else if (u < 0.72) {
          const j = Math.sin(((u - 0.25) / 0.47) * Math.PI)
          offDx = dir * j * 7
          offDy = -j * 11
          scx = 0.92; scy = 1.12
          rot = dir * j * 0.14
        }
      } else if (v.act === 'look') {
        const j = Math.sin((v.actT / Math.max(0.1, v.actDur)) * Math.PI)
        offDy = -j * 2.2
        rot = (v.flipDir ? -1 : 1) * j * 0.07
      } else if (v.act === 'eat') {
        const chew = Math.abs(Math.sin(v.actT * 13))
        scy = 0.92 + chew * 0.08
        scx = 1.05 - chew * 0.04
        rot = (v.flipDir ? -1 : 1) * (0.10 + chew * 0.08)
        offDy = chew * 1.2
      }

      // タップでなでた時のぷるん弾み＆喜びジャンプ
      if (v.squash) {
        const t = (performance.now() - v.squash) / 1000
        if (t < 0.42) {
          const o = Math.sin(t / 0.42 * Math.PI * 2) * (1 - t / 0.42) * 0.2
          scx *= 1 + o; scy *= 1 - o
          if ((v.petCount || 0) >= 3) offDy -= Math.sin(t / 0.42 * Math.PI) * 4
        } else v.squash = 0
      }

      list.push({
        y: sortY,
        draw: () => {
          if (v.atBowl || !sp.front || sp.y >= baseY - 4) shadow(drawX + offDx, drawY, im.width * 0.38)
          const flip = pose === 'sit' ? !!v.flipDir : false
          drawImg(im, drawX + offDx, drawY + offDy, flip, scx, scy, rot)
          if (pose === 'sleep') {
            const z = (clock * 0.7 + phase) % 1
            ctx.globalAlpha = Math.sin(z * Math.PI)
            ctx.fillStyle = curPeriod === 'night' ? '#cfd6ff' : '#26305a'
            ctx.font = '8px DotGothic16'
            ctx.fillText('z', Math.round(drawX + 8 + z * 6), Math.round(drawY - im.height - z * 8))
            ctx.globalAlpha = 1
          }
        },
      })
    }

    // 歩行中の猫たち（2コマ歩行アニメーション＋軽快なステップ）
    for (const w of walkers) {
      const stepAlt = Math.floor(w.t * 8.5) % 2 === 1
      const im = (stepAlt && walkAlt[w.cat]) ? walkAlt[w.cat] : img[`sprites/cat_${w.cat}_walk`]
      const hop = Math.abs(Math.sin(w.t * 8.5 * Math.PI)) * 1.6
      const sway = Math.sin(w.t * 8.5 * Math.PI) * 0.04
      list.push({
        y: w.y,
        draw: () => {
          ctx.globalAlpha = w.alpha
          shadow(w.x, w.y, im.width * 0.36)
          drawImg(im, w.x, w.y - hop, w.flip, 1, 1 + Math.sin(w.t * 17) * 0.025, sway)
          ctx.globalAlpha = 1
        },
      })
    }

    list.sort((a, b) => a.y - b.y)
    for (const d of list) d.draw()

    // 3. 時間帯と光源家具に応じたライティング＆空気感エフェクト
    const isDark = curPeriod === 'night' || curPeriod === 'evening'
    if (curPeriod === 'morning' || curPeriod === 'day' || curPeriod === 'evening') {
      // 窓辺から差し込む陽だまりの微粒子
      const moteCol = curPeriod === 'evening' ? '255,190,120' : (curPeriod === 'morning' ? '220,245,255' : '255,245,190')
      for (const m of motes) {
        const mx = m.x + Math.sin(clock * 0.7 + m.phase) * 8
        const my = ((m.y - clock * m.sp) % 190 + 190) % 190 + 55
        const ma = (0.25 + 0.35 * Math.sin(clock * 2 + m.phase)) * 0.7
        ctx.fillStyle = `rgba(${moteCol},${ma})`
        ctx.fillRect(Math.round(mx), Math.round(my), 1, 1)
      }
    }

    // 猫や家具にも時間帯の空気感をなじませるカラーグレーディング＋動的ライト
    if (curPeriod === 'night') {
      ctx.fillStyle = `rgba(18, 26, 62, ${0.22 * periodBlend})`
      ctx.fillRect(0, 0, W, H)
    } else if (curPeriod === 'evening') {
      ctx.fillStyle = `rgba(255, 130, 55, ${0.10 * periodBlend})`
      ctx.fillRect(0, 0, W, H)
    } else if (curPeriod === 'morning') {
      ctx.fillStyle = `rgba(185, 225, 255, ${0.07 * periodBlend})`
      ctx.fillRect(0, 0, W, H)
    }

    // 夕方・夜のランプ・ストーブ・こたつの温かい加算ライト表現
    if (isDark || S.slots.some((f) => f === 'stove')) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      const flicker = 1 + Math.sin(clock * 7.3) * 0.04 + Math.sin(clock * 13.1) * 0.025
      if (isDark) {
        const baseGlow = curPeriod === 'night' ? 0.22 : 0.10
        drawLightHalo(374, 48, 72 * flicker, [255, 190, 95], baseGlow * periodBlend)
      }
      S.slots.forEach((f, si) => {
        if (!f || !FURN[f] || !FURN[f].glow) return
        const g = FURN[f].glow, s = SLOTS[si]
        const strength = curPeriod === 'night' ? 0.28 : (curPeriod === 'evening' ? 0.16 : (f === 'stove' ? 0.08 : 0))
        if (strength > 0) {
          drawLightHalo(s.x, s.y + g.yOff, g.r * flicker, g.col, strength)
        }
      })
      ctx.restore()
    }

    // 4. パーティクル・テキストエフェクト描画
    for (let i = fx.length - 1; i >= 0; i--) {
      const p = fx[i]; p.t += dt
      if (p.t < 0) continue
      if (p.t > p.life) { fx.splice(i, 1); continue }
      const a = 1 - p.t / p.life
      ctx.globalAlpha = Math.min(1, a * 1.5)
      if (p.type === 'text') {
        const e = 1 - Math.pow(1 - Math.min(1, p.t / 0.5), 3)
        ctx.font = '10px DotGothic16'; ctx.textAlign = 'center'
        ctx.fillStyle = '#26305a'; ctx.fillText(p.str, Math.round(p.x) + 1, Math.round(p.y - e * 14) + 1)
        ctx.fillStyle = p.color; ctx.fillText(p.str, Math.round(p.x), Math.round(p.y - e * 14))
        ctx.textAlign = 'start'
      } else if (p.type === 'heart') {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 10 * dt
        drawImg(img['sprites/icon_heart_s'], p.x, p.y)
      } else if (p.type === 'spark') {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.92; p.vy *= 0.92
        ctx.fillStyle = a > 0.5 ? '#fff6c0' : '#ffd166'
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2)
      } else if (p.type === 'dust') {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.9
        ctx.fillStyle = '#e8d6ad'
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 2)
      } else if (p.type === 'crumb') {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 65 * dt
        ctx.fillStyle = '#d98a4e'
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2)
      } else if (p.type === 'steam') {
        p.x += p.vx * dt + Math.sin(clock * 4 + p.y * 0.2) * 0.15
        p.y += p.vy * dt
        ctx.globalAlpha = a * 0.55
        ctx.fillStyle = '#ffffff'
        const sz = p.t > p.life * 0.5 ? 3 : 2
        ctx.fillRect(Math.round(p.x), Math.round(p.y), sz, sz)
      }
      ctx.globalAlpha = 1
    }

    // ビネットオーバーレイ
    const gr = ctx.createRadialGradient(W * 0.6, H * 0.35, 40, W * 0.5, H * 0.5, W * 0.72)
    const vigOuter = curPeriod === 'night' ? 'rgba(8,8,24,0.40)' : 'rgba(20,10,40,0.26)'
    gr.addColorStop(0, 'rgba(255,220,150,0.04)'); gr.addColorStop(1, vigOuter)
    ctx.fillStyle = gr; ctx.fillRect(-2, -2, W + 4, H + 4)

    requestAnimationFrame(frame)
  }

  // ---------------- boot ----------------
  const blank = document.createElement('canvas'); blank.width = blank.height = 1
  for (const n of imageList) img[n] = blank
  renderText()
  requestAnimationFrame(frame)
  await palcade.ready()
  onb(1, 'Title shown')

  let done = 0
  const total = imageList.length + 2
  const tick = () => { done++; $('loadBar').style.width = (done / total * 100) + '%' }
  await Promise.all([
    ...imageList.map((n) => new Promise((res) => {
      const im = new Image()
      im.onload = () => { img[n] = im; tick(); res() }
      im.onerror = () => { console.error('image failed', n); tick(); res() }
      im.src = `assets/${n}.png`
    })),
    loadAudio().then(tick),
    load().then(tick),
  ])
  buildWalkFrames()
  muted = !!S.muted
  updateFish(false); updateFood(); updateTimeHud()
  $('startBtn').disabled = false
  renderText()

  async function begin() {
    if (started) return
    $('startBtn').disabled = true
    await initAudio()
    await palcade.gameservice.start()
    const res = offlineProgress()
    started = true
    onb(2, 'Started')
    $('title').classList.add('hidden'); $('hud').classList.remove('hidden')
    startBgm()
    sfx('meow1', 0.5)
    updateFish(false); updateFood(); updateTimeHud(); renderShop(); renderHint()
    if (res.away > 60 * 1000) openWelcome(res)
    save()
  }
  $('startBtn').onclick = begin
  $('title').addEventListener('click', (e) => { if (e.target.closest('select')) return; if (!$('startBtn').disabled) begin() })

  document.addEventListener('visibilitychange', () => {
    if (!started) return
    if (document.hidden) { save(); if (actx) actx.suspend() }
    else {
      if (actx) actx.resume()
      updateTimeHud()
      const away = Date.now() - S.lastSeen
      if (away > 5000) { const r = offlineProgress(); if (away > 60 * 1000 && r.n) openWelcome(r) }
    }
  })
  window.addEventListener('pagehide', () => { if (started) save() })

  // プレビュー・テスト用デバッグフック
  window.__neko = {
    S: () => S,
    step: (sec) => { const t = Date.now(); for (let i = 0; i < sec; i++) stepSim(t + i * 1000, 1, true) },
    fish: (n) => { S.fish += n; updateFish(true); renderShop() },
    away: (ms) => { S.lastSeen = Date.now() - ms; const r = offlineProgress(); openWelcome(r); return r },
    time: (m) => setTimeMode(m),
  }
})().catch((e) => { console.error(e); throw e })
