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
        controls: '家具を置いて、ごはんを入れて、のんびり待とう。ねこをタップでなでる、にぼしをタップで拾う。',
        food: 'ごはん',
        foodEmpty: 'からっぽ',
        book: 'ねこ図鑑',
        sound: 'おと',
        soundOn: 'おと ON',
        soundOff: 'おと OFF',
        shopTitle: '家具',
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
        // furniture
        f_box: 'ダンボール', f_yarn: '毛糸玉', f_bed: 'ねこベッド', f_cushion: 'ざぶとん',
        f_grass: 'ねこ草', f_tunnel: 'ねこトンネル', f_tower: 'キャットタワー', f_kotatsu: 'こたつ',
        // cats
        c_tora: 'ちゃとら', c_mike: 'みけ', c_kuro: 'くろ', c_shiro: 'しろ', c_saba: 'さばとら',
        c_hachi: 'はちわれ', c_siam: 'シャムさん', c_king: 'おやぶん',
        d_tora: '人なつっこい。ダンボールが だいすき。',
        d_mike: '気まぐれ。毛糸玉で よく遊ぶ。',
        d_kuro: 'しずかな ねこ。トンネルや ねこ草が好き。',
        d_shiro: 'ふわふわ。ベッドで ねむるのが好き。',
        d_saba: 'のんびりや。ざぶとんで ごろごろ。',
        d_hachi: 'くいしんぼう。どこでも ねる。',
        d_siam: 'めったに来ない。高い所が好きらしい。',
        d_king: 'こたつと 高級ツナ缶が そろうと…？',
        h_tora: 'ダンボールが好きらしい', h_mike: '毛糸玉が好きらしい', h_kuro: 'トンネルが好きらしい',
        h_shiro: 'ふかふかベッドが好きらしい', h_saba: 'ざぶとんが好きらしい', h_hachi: 'ダンボールでも来るらしい',
        h_siam: 'キャットタワーと ツナ缶…？', h_king: 'こたつと 高級ツナ缶…？',
      },
      en: {
        title: 'Neko no 1DK',
        subtitle: 'A tiny room where pixel cats drop by',
        start: 'Click / Tap to start',
        loading: 'Loading…',
        controls: 'Place furniture, fill the bowl and wait. Tap cats to pet them, tap sardines to pick them up.',
        food: 'Food',
        foodEmpty: 'Empty',
        book: 'Cat Book',
        sound: 'Sound',
        soundOn: 'Sound ON',
        soundOff: 'Sound OFF',
        shopTitle: 'Furniture',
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
        tuna: 'Fancy tuna (1 hour, rare cats)',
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
        f_box: 'Cardboard Box', f_yarn: 'Yarn Ball', f_bed: 'Cat Bed', f_cushion: 'Zabuton',
        f_grass: 'Cat Grass', f_tunnel: 'Cat Tunnel', f_tower: 'Cat Tower', f_kotatsu: 'Kotatsu',
        c_tora: 'Ginger', c_mike: 'Calico', c_kuro: 'Shadow', c_shiro: 'Snowball', c_saba: 'Mackerel',
        c_hachi: 'Tuxedo', c_siam: 'Lady Siam', c_king: 'The Boss',
        d_tora: 'Friendly. Loves cardboard boxes.',
        d_mike: 'Whimsical. Often plays with yarn.',
        d_kuro: 'A quiet cat. Likes tunnels and cat grass.',
        d_shiro: 'Fluffy. Loves napping in a bed.',
        d_saba: 'Laid-back. Lounges on cushions.',
        d_hachi: 'A big eater. Sleeps anywhere.',
        d_siam: 'Rarely visits. Seems to like high places.',
        d_king: 'When a kotatsu and fancy tuna are both out…?',
        h_tora: 'Seems to like boxes', h_mike: 'Seems to like yarn', h_kuro: 'Seems to like tunnels',
        h_shiro: 'Seems to like soft beds', h_saba: 'Seems to like cushions', h_hachi: 'Shows up for boxes too',
        h_siam: 'A cat tower and tuna…?', h_king: 'A kotatsu and fancy tuna…?',
      },
    },
  })

  // ---------------- data ----------------
  const W = 512, H = 341
  const ENTRANCE = { x: 240, y: 300 }
  const SLOTS = [
    { x: 95, y: 170 }, { x: 205, y: 128 }, { x: 318, y: 118 },
    { x: 420, y: 180 }, { x: 160, y: 246 }, { x: 305, y: 240 },
  ]
  const BOWL = { x: 400, y: 262 }
  const FURN = {
    box:     { cost: 0,   spots: [{ x: 0, y: -14, pose: 'sleep', front: true }], fav: { tora: 5, hachi: 3, kuro: 1 } },
    yarn:    { cost: 50,  spots: [{ x: -22, y: 2, pose: 'sit' }], fav: { mike: 5, tora: 2, hachi: 1 } },
    bed:     { cost: 100,  spots: [{ x: 0, y: -10, pose: 'sleep', front: true }], fav: { shiro: 5, mike: 2, saba: 1 } },
    cushion: { cost: 150,  spots: [{ x: 0, y: -16, pose: 'sleep', front: true }], fav: { saba: 5, hachi: 2, shiro: 1 } },
    grass:   { cost: 220, spots: [{ x: 22, y: 3, pose: 'sit' }], fav: { kuro: 4, saba: 2, tora: 1 } },
    tunnel:  { cost: 320, spots: [{ x: -26, y: 3, pose: 'sit' }, { x: 8, y: -12, pose: 'sleep', front: true }], fav: { kuro: 5, hachi: 2, mike: 1 } },
    tower:   { cost: 480, spots: [{ x: -14, y: -36, pose: 'sit', front: true }, { x: 7, y: -73, pose: 'sleep', front: true }], fav: { siam: 3, shiro: 2, tora: 1 } },
    kotatsu: { cost: 650, spots: [{ x: -26, y: 6, pose: 'sleep' }, { x: 26, y: 8, pose: 'sit' }], fav: { hachi: 3, saba: 3, king: 2 } },
  }
  const FURN_ORDER = ['box', 'yarn', 'bed', 'cushion', 'grass', 'tunnel', 'tower', 'kotatsu']
  const CATS = {
    tora:  { base: 3,   gift: [3, 6],  stay: [150, 300] },
    mike:  { base: 2,   gift: [3, 7],  stay: [120, 260] },
    kuro:  { base: 2,   gift: [4, 8],  stay: [150, 300] },
    shiro: { base: 1,   gift: [5, 9],  stay: [180, 360] },
    saba:  { base: 2,   gift: [3, 7],  stay: [180, 360] },
    hachi: { base: 3,   gift: [3, 6],  stay: [150, 300] },
    siam:  { base: 0.2, gift: [12, 20], stay: [120, 240], tuna: 3 },
    king:  { base: 0,   gift: [60, 90], stay: [180, 300] },
  }
  const CAT_ORDER = ['tora', 'mike', 'kuro', 'shiro', 'saba', 'hachi', 'siam', 'king']
  const FOOD_MS = 60 * 60 * 1000
  const TUNA_COST = 60
  const ARRIVE_RATE = 1 / 45 // per empty spot per second (with food)

  // ---------------- assets ----------------
  const img = {}
  const sounds = {}
  const imageList = ['room']
  for (const f of FURN_ORDER) imageList.push('sprites/f_' + f)
  for (const c of CAT_ORDER) for (const p of ['sit', 'sleep', 'walk']) imageList.push(`sprites/cat_${c}_${p}`)
  imageList.push('sprites/bowl_empty', 'sprites/bowl_kibble', 'sprites/bowl_tuna', 'sprites/icon_fish_s', 'sprites/icon_heart_s')
  const soundList = ['meow1', 'meow2', 'purr', 'coin', 'place', 'click', 'food', 'jingle']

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

  // ---------------- state ----------------
  const newState = () => ({
    v: 1, fish: 40,
    owned: ['box'], slots: [null, null, 'box', null, null, null],
    food: { type: 'kibble', until: 0 },
    visits: [], gifts: [],
    book: {}, totalVisits: 0, lastSeen: Date.now(), muted: false,
  })
  let S = newState()
  let started = false

  async function load() {
    try {
      const saved = await palcade.gameservice.save.get('room')
      if (saved && saved.v === 1) S = Object.assign(newState(), saved)
    } catch (e) { console.warn('save.get failed', e) }
  }
  let saveTimer = null
  function save() {
    S.lastSeen = Date.now()
    const snapshot = JSON.parse(JSON.stringify(S))
    palcade.gameservice.save.set('room', snapshot).catch((e) => console.warn('save failed', e))
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 600) }

  const rnd = (a, b) => a + Math.random() * (b - a)
  const rint = (a, b) => Math.floor(rnd(a, b + 1))

  // ---------------- simulation (shared by live + offline) ----------------
  function spotsFree() {
    const list = []
    S.slots.forEach((f, si) => {
      if (!f) return
      FURN[f].spots.forEach((sp, pi) => {
        if (!S.visits.some((v) => v.slot === si && v.spot === pi)) list.push({ si, pi, f })
      })
    })
    return list
  }
  function foodOn(t) { return S.food.until > t }
  function pickCat(f, t) {
    const tuna = foodOn(t) && S.food.type === 'tuna'
    const present = new Set(S.visits.map((v) => v.cat))
    const weights = []
    for (const c of CAT_ORDER) {
      if (present.has(c)) continue
      let w = CATS[c].base * 0.4 + (FURN[f].fav[c] || 0)
      if (c === 'siam') w = (S.slots.includes('tower') ? 1 : 0.15) * (tuna ? CATS.siam.tuna : 0.3) * (FURN[f].fav.siam ? 1 : 0.5)
      if (c === 'king') w = (tuna && S.slots.includes('kotatsu') && f === 'kotatsu') ? 1.2 : 0
      if (w > 0) weights.push([c, w])
    }
    const sum = weights.reduce((a, b) => a + b[1], 0)
    if (!sum) return null
    let r = Math.random() * sum
    for (const [c, w] of weights) { r -= w; if (r <= 0) return c }
    return weights[weights.length - 1][0]
  }
  function catLeaves(v, live) {
    const c = CATS[v.cat]
    const love = (S.book[v.cat] && S.book[v.cat].love) || 0
    const amount = rint(c.gift[0], c.gift[1]) + Math.floor(love / 3) + (v.petted ? 2 : 0)
    const sp = slotSpot(v.slot, v.spot), base = SLOTS[v.slot]
    const gx = Math.max(30, Math.min(470, base.x + (sp.x - base.x) * 0.6 + rnd(-10, 10)))
    const gy = Math.min(272, base.y + rnd(6, 12))
    S.gifts.push({ x: Math.round(gx), y: Math.round(gy), amount, cat: v.cat })
    if (S.gifts.length > 24) { // merge oldest gifts to keep the floor tidy
      const g = S.gifts.shift(); S.gifts[0].amount += g.amount
    }
    if (live) spawnLeaving(v)
  }
  function stepSim(t, dt, live) {
    // departures
    for (let i = S.visits.length - 1; i >= 0; i--) {
      const v = S.visits[i]
      if (v.leaveAt <= t || !S.slots[v.slot]) {
        S.visits.splice(i, 1)
        catLeaves(v, live)
      }
    }
    // arrivals
    if (!foodOn(t)) return 0
    const tuna = S.food.type === 'tuna'
    let arrived = 0
    for (const sp of spotsFree()) {
      if (Math.random() < ARRIVE_RATE * dt * (tuna ? 1.6 : 1)) {
        const cat = pickCat(sp.f, t)
        if (!cat) continue
        const c = CATS[cat]
        const v = { cat, slot: sp.si, spot: sp.pi, arrivedAt: t, leaveAt: t + rnd(c.stay[0], c.stay[1]) * 1000, petted: false }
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
    let from = Math.max(S.lastSeen || now, now - 8 * 3600 * 1000)
    const before = S.totalVisits
    const seenBefore = new Set(CAT_ORDER.filter((c) => S.book[c] && S.book[c].seen))
    const step = 10
    let t = from
    while (t + step * 1000 <= now) { t += step * 1000; stepSim(t, step, false) }
    const n = S.totalVisits - before
    const newCats = CAT_ORDER.filter((c) => S.book[c] && S.book[c].seen && !seenBefore.has(c))
    return { n, away: now - (S.lastSeen || now), newCats }
  }

  // ---------------- view objects ----------------
  function slotSpot(si, pi) {
    const s = SLOTS[si], f = S.slots[si]
    const sp = f ? FURN[f].spots[pi] : { x: 0, y: 0 }
    return { x: s.x + sp.x, y: s.y + sp.y, pose: sp.pose, front: sp.front }
  }
  const walkers = [] // {cat, x, y, tx, ty, visit|null, leaving, t}
  const fx = [] // particles / floating text
  function spawnArriving(v, first) {
    const sp = slotSpot(v.slot, v.spot)
    walkers.push({ cat: v.cat, x: ENTRANCE.x + rnd(-10, 10), y: ENTRANCE.y + 10, tx: sp.x, ty: sp.y + (sp.y < SLOTS[v.slot].y - 20 ? (SLOTS[v.slot].y - sp.y) : 0), visit: v, leaving: false, t: 0, alpha: 0 })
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
    const sp = slotSpot(v.slot, v.spot)
    const groundY = Math.max(sp.y, SLOTS[v.slot] ? SLOTS[v.slot].y : sp.y)
    walkers.push({ cat: v.cat, x: sp.x, y: groundY, tx: ENTRANCE.x + rnd(-10, 10), ty: ENTRANCE.y + 14, visit: null, leaving: true, t: 0, alpha: 1 })
  }

  function floatText(x, y, str, color) { fx.push({ type: 'text', x, y, str, color, t: 0, life: 1.2 }) }
  function hearts(x, y) { for (let i = 0; i < 4; i++) fx.push({ type: 'heart', x: x + rnd(-8, 8), y: y - rnd(0, 8), vx: rnd(-8, 8), vy: rnd(-30, -18), t: -i * 0.08, life: 1.1 }) }
  function sparkles(x, y, n = 8) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = rnd(20, 50); fx.push({ type: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 10, t: 0, life: rnd(0.4, 0.8) }) } }
  function dust(x, y) { for (let i = 0; i < 10; i++) { const a = Math.random() * Math.PI; fx.push({ type: 'dust', x: x + rnd(-14, 14), y, vx: Math.cos(a) * rnd(10, 30) * (Math.random() < .5 ? -1 : 1), vy: -rnd(4, 14), t: 0, life: rnd(0.4, 0.7) }) } }

  // furniture pop animation
  const pops = {} // slot -> t
  let shake = 0

  // ---------------- UI ----------------
  let mode = 'idle' // idle | place
  let placing = null
  function renderText() {
    document.documentElement.lang = text.locale
    document.title = text.t('title')
    $('logo').textContent = text.t('title')
    $('subtitle').textContent = text.t('subtitle')
    $('startBtn').textContent = $('startBtn').disabled ? text.t('loading') : text.t('start')
    $('controls').textContent = text.t('controls')
    $('foodLabel').textContent = text.t('food')
    $('bookLabel').textContent = text.t('book')
    $('muteLabel').textContent = muted ? text.t('soundOff') : text.t('soundOn')
    $('langSel').value = text.locale; $('langSel2').value = text.locale
    renderShop(); renderHint()
    if (modalRender) modalRender()
    hidePopup()
  }
  function renderShop() {
    const shop = $('shop')
    $('barTitle').innerHTML = ''
    const a = document.createElement('span'); a.textContent = text.t('shopTitle')
    const b = document.createElement('span'); b.textContent = text.t('shopHint')
    $('barTitle').append(a, b)
    shop.innerHTML = ''
    for (const f of FURN_ORDER) {
      const owned = S.owned.includes(f), placed = S.slots.includes(f)
      const el = document.createElement('div')
      el.className = 'item' + (placed ? ' placed' : '') + (!owned && S.fish < FURN[f].cost ? ' poor' : '') + (placing === f ? ' sel' : '')
      const pic = document.createElement('div'); pic.className = 'pic'
      const im = document.createElement('img'); im.src = `assets/sprites/f_${f}.png`; im.alt = ''
      im.style.height = Math.min(46, img['sprites/f_' + f] ? img['sprites/f_' + f].height : 40) + 'px'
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
    const left = Math.max(0, S.food.until - now)
    const g = $('foodGauge')
    g.style.width = (left / FOOD_MS * 100) + '%'
    g.classList.toggle('tuna', S.food.type === 'tuna')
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
    // cats on the replaced/moved slots wander off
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
  function showPopup(lx, ly, titleStr, buttons) {
    const p = $('popup'); p.innerHTML = ''
    const t = document.createElement('div'); t.className = 'ptitle'; t.textContent = titleStr; p.append(t)
    for (const b of buttons) {
      const el = document.createElement('button')
      const sp = document.createElement('span'); sp.textContent = b.label; el.append(sp)
      if (b.cost) { const r = document.createElement('span'); const im = document.createElement('img'); im.src = 'assets/sprites/icon_fish.png'; r.append(im, document.createTextNode(String(b.cost))); r.style.display = 'flex'; r.style.alignItems = 'center'; el.append(r) }
      el.disabled = !!b.disabled
      el.onclick = (e) => { e.stopPropagation(); sfx('click', 0.6); hidePopup(); b.fn() }
      p.append(el)
    }
    p.classList.remove('hidden')
    const px = offX + lx * scale, py = offY + ly * scale
    const r = p.getBoundingClientRect()
    p.style.left = Math.max(6, Math.min(window.innerWidth - r.width - 6, px - r.width / 2)) + 'px'
    p.style.top = Math.max(50, Math.min(window.innerHeight - r.height - 130, py - r.height - 20)) + 'px'
  }
  function hidePopup() { $('popup').classList.add('hidden') }

  function fillFood(type) {
    if (type === 'tuna') {
      if (S.fish < TUNA_COST) { toast(text.t('notEnough')); shakeEl($('fishBox')); return }
      S.fish -= TUNA_COST; updateFish(true)
    }
    S.food = { type, until: Date.now() + FOOD_MS }
    sfx('food', 0.9)
    sparkles(BOWL.x, BOWL.y - 10, 10)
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
          const hearts = Math.min(5, Math.floor(b.love / 3))
          lv.textContent = '♥'.repeat(hearts) + '♡'.repeat(5 - hearts)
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
        for (const c of cats) { const im = document.createElement('img'); im.src = `assets/sprites/cat_${c}_icon.png`; wc.append(im) }
        box.append(wc)
      }
      if (!foodOn(Date.now())) { const p2 = document.createElement('p'); p2.textContent = text.t('welcomeFood'); box.append(p2) }
      const c = document.createElement('div'); c.className = 'center'
      const btn = document.createElement('button'); btn.className = 'bigBtn'; btn.textContent = text.t('ok')
      btn.onclick = () => { sfx('click', 0.6); closeModal() }
      c.append(btn); box.append(c)
    })
  }

  $('bookBtn').onclick = () => { sfx('click', 0.6); hidePopup(); openBook() }
  $('muteBtn').onclick = () => { setMuted(!muted); S.muted = muted; sfx('click', 0.6); saveSoon() }
  const onLang = (e) => { text.setLocale(e.target.value) }
  $('langSel').onchange = onLang; $('langSel2').onchange = onLang
  $('langSel').addEventListener('click', (e) => e.stopPropagation())
  text.onChange(renderText)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') { if (started) { setMuted(!muted); S.muted = muted; saveSoon() } }
    if (e.key === 'Escape') { if (mode === 'place') cancelPlace(); hidePopup(); if (modalRender) closeModal() }
  })

  // ---------------- input on canvas ----------------
  function toLogical(e) {
    const r = canvas.getBoundingClientRect()
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }
  }
  function catScreenBox(v) {
    const sp = slotSpot(v.slot, v.spot)
    const im = img[`sprites/cat_${v.cat}_${sp.pose}`]
    return { x: sp.x - im.width / 2, y: sp.y - im.height, w: im.width, h: im.height, sp }
  }
  canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); if (mode === 'place') cancelPlace() })
  canvas.addEventListener('pointerdown', (e) => {
    if (!started || modalRender) return
    if (e.button === 2) return
    const p = toLogical(e)
    hidePopup()
    if (mode === 'place') {
      let best = -1, bd = 1e9
      SLOTS.forEach((s, i) => { const d = Math.hypot(s.x - p.x, (s.y - 10) - p.y); if (d < bd) { bd = d; best = i } })
      if (bd < 36) placeAt(best)
      else cancelPlace()
      return
    }
    // gifts
    for (let i = S.gifts.length - 1; i >= 0; i--) {
      const g = S.gifts[i]
      if (Math.hypot(g.x - p.x, g.y - 3 - p.y) < 13) { collectGift(i); return }
    }
    // cats (front-most first)
    const sorted = S.visits.filter((v) => !v.walking).map((v) => ({ v, b: catScreenBox(v) })).sort((a, b) => b.b.sp.y - a.b.sp.y)
    for (const { v, b } of sorted) {
      if (p.x >= b.x - 3 && p.x <= b.x + b.w + 3 && p.y >= b.y - 3 && p.y <= b.y + b.h + 3) { petCat(v, b); return }
    }
    // bowl
    if (Math.abs(p.x - BOWL.x) < 20 && p.y > BOWL.y - 26 && p.y < BOWL.y + 4) {
      sfx('click', 0.6)
      showPopup(BOWL.x, BOWL.y - 24, text.t('foodTitle'), [
        { label: text.t('kibble'), fn: () => fillFood('kibble') },
        { label: text.t('tuna'), cost: TUNA_COST, disabled: S.fish < TUNA_COST, fn: () => fillFood('tuna') },
      ])
      return
    }
    // furniture
    for (let si = 0; si < SLOTS.length; si++) {
      const f = S.slots[si]; if (!f) continue
      const im = img['sprites/f_' + f], s = SLOTS[si]
      if (p.x >= s.x - im.width / 2 && p.x <= s.x + im.width / 2 && p.y >= s.y - im.height && p.y <= s.y + 2) {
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
    for (let i = S.visits.length - 1; i >= 0; i--) { const v = S.visits[i]; if (v.slot === si) { S.visits.splice(i, 1); catLeaves(v, true) } }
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
    hearts(b.sp.x, b.y)
    sfx('purr', 0.6, rnd(0.95, 1.05))
    if (Math.random() < 0.4) sfx(Math.random() < 0.5 ? 'meow1' : 'meow2', 0.4, rnd(1, 1.15))
    if (!v.petted) { v.petted = true; if (book) book.love++; floatText(b.sp.x, b.y - 6, '♥', '#f27a9a') }
    saveSoon()
  }

  // ---------------- render ----------------
  function drawImg(im, x, y, flip, sx = 1, sy = 1) {
    ctx.save()
    ctx.translate(Math.round(x), Math.round(y))
    ctx.scale(flip ? -sx : sx, sy)
    ctx.drawImage(im, -Math.round(im.width / 2), -im.height)
    ctx.restore()
  }
  function shadow(x, y, w) {
    ctx.fillStyle = 'rgba(60,30,10,0.28)'
    ctx.beginPath(); ctx.ellipse(Math.round(x), Math.round(y), w, w * 0.35, 0, 0, Math.PI * 2); ctx.fill()
  }
  let last = performance.now(), simAcc = 0, uiAcc = 0, saveAcc = 0, clock = 0
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now; clock += dt
    if (started) {
      simAcc += dt
      if (simAcc >= 0.5) { stepSim(Date.now(), simAcc, true); simAcc = 0 }
      uiAcc += dt
      if (uiAcc > 1) { uiAcc = 0; updateFood(); renderHint() }
      saveAcc += dt
      if (saveAcc > 15) { saveAcc = 0; save() }
    }
    // walkers
    for (let i = walkers.length - 1; i >= 0; i--) {
      const w = walkers[i]; w.t += dt
      const dx = w.tx - w.x, dy = w.ty - w.y, d = Math.hypot(dx, dy)
      const sp = 34
      w.alpha = w.leaving ? Math.min(1, Math.max(0, d / 20)) : Math.min(1, w.t * 3)
      if (d < 1.5) {
        walkers.splice(i, 1)
        if (w.visit) { w.visit.walking = false; w.visit.squash = performance.now() }
      } else { w.x += dx / d * Math.min(d, sp * dt); w.y += dy / d * Math.min(d, sp * dt); w.flip = dx < 0 }
      if (w.visit && !S.visits.includes(w.visit)) walkers.splice(i, 1)
    }

    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.imageSmoothingEnabled = false
    let sx = 0, sy = 0
    if (shake > 0) { shake -= dt; sx = Math.round(rnd(-1, 1)); sy = Math.round(rnd(-1, 1)) }
    ctx.translate(sx, sy)
    ctx.drawImage(img.room, 0, 0, W, H)

    // drawables sorted by y
    const list = []
    S.slots.forEach((f, si) => {
      const s = SLOTS[si]
      if (f) {
        let p = pops[si]
        let scx = 1, scy = 1
        if (p !== undefined) {
          pops[si] = p + dt; p = pops[si]
          const e = Math.min(1, p / 0.35)
          const o = Math.sin(e * Math.PI * 2.2) * (1 - e) * 0.35
          scx = 1 - o * 0.6; scy = 1 + o
          if (p > 0.4) delete pops[si]
        }
        list.push({ y: s.y, draw: () => { shadow(s.x, s.y - 1, img['sprites/f_' + f].width * 0.42); drawImg(img['sprites/f_' + f], s.x, s.y, false, scx, scy) } })
      }
    })
    if (mode === 'place') {
      SLOTS.forEach((s, i) => list.push({ y: 999, draw: () => {
        const pulse = 1 + Math.sin(clock * 6 + i) * 0.12
        ctx.strokeStyle = S.slots[i] ? 'rgba(255,209,102,0.9)' : 'rgba(255,255,255,0.95)'
        ctx.lineWidth = 2
        ctx.beginPath(); ctx.ellipse(s.x, s.y - 2, 18 * pulse, 7 * pulse, 0, 0, Math.PI * 2); ctx.stroke()
        ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill()
      } }))
    }
    // bowl
    const bowlKey = foodOn(Date.now()) ? (S.food.type === 'tuna' ? 'bowl_tuna' : 'bowl_kibble') : 'bowl_empty'
    list.push({ y: BOWL.y, draw: () => {
      drawImg(img['sprites/' + bowlKey], BOWL.x, BOWL.y)
      if (!foodOn(Date.now()) && started) {
        const bob = Math.round(Math.sin(clock * 4) * 2)
        ctx.fillStyle = '#26305a'; ctx.fillRect(BOWL.x - 5, BOWL.y - 40 + bob, 10, 11)
        ctx.fillStyle = '#ffd166'; ctx.fillRect(BOWL.x - 4, BOWL.y - 39 + bob, 8, 9)
        ctx.fillStyle = '#26305a'; ctx.fillRect(BOWL.x - 1, BOWL.y - 38 + bob, 2, 5); ctx.fillRect(BOWL.x - 1, BOWL.y - 32 + bob, 2, 1)
      }
    } })
    // gifts
    S.gifts.forEach((g, gi) => list.push({ y: g.y - 0.5, draw: () => {
      const bob = Math.round(Math.sin(clock * 3 + gi) * 1)
      shadow(g.x, g.y, 5)
      drawImg(img['sprites/icon_fish_s'], g.x, g.y - 1 + bob)
      if (Math.sin(clock * 2.3 + gi * 1.7) > 0.93) { ctx.fillStyle = '#fff'; ctx.fillRect(g.x + 4, g.y - 9 + bob, 1, 3); ctx.fillRect(g.x + 3, g.y - 8 + bob, 3, 1) }
    } }))
    // resting cats
    for (const v of S.visits) {
      if (v.walking) continue
      const sp = slotSpot(v.slot, v.spot)
      const im = img[`sprites/cat_${v.cat}_${sp.pose}`]
      const baseY = SLOTS[v.slot].y
      const sortY = sp.front ? baseY + 0.5 : sp.y
      let scx = 1, scy = 1
      if (sp.pose === 'sleep') { scy = 1 + Math.sin(clock * 2 + v.arrivedAt) * 0.035 }
      if (v.squash) {
        const t = (performance.now() - v.squash) / 1000
        if (t < 0.4) { const o = Math.sin(t / 0.4 * Math.PI * 2) * (1 - t / 0.4) * 0.18; scx = 1 + o; scy = 1 - o } else v.squash = 0
      }
      list.push({ y: sortY, draw: () => {
        if (!sp.front || sp.y >= baseY - 4) shadow(sp.x, sp.y, im.width * 0.38)
        drawImg(im, sp.x, sp.y, (v.slot + v.spot) % 2 === 1 && sp.pose === 'sit', scx, scy)
        if (sp.pose === 'sleep') {
          const z = (clock * 0.7 + v.arrivedAt / 1000) % 1
          ctx.globalAlpha = Math.sin(z * Math.PI)
          ctx.fillStyle = '#26305a'; ctx.font = '8px DotGothic16'
          ctx.fillText('z', Math.round(sp.x + 8 + z * 6), Math.round(sp.y - im.height - z * 8))
          ctx.globalAlpha = 1
        }
      } })
    }
    // walking cats
    for (const w of walkers) {
      const im = img[`sprites/cat_${w.cat}_walk`]
      const hop = Math.abs(Math.sin(w.t * 9)) * 1.5
      list.push({ y: w.y, draw: () => {
        ctx.globalAlpha = w.alpha
        shadow(w.x, w.y, im.width * 0.36)
        drawImg(im, w.x, w.y - hop, w.flip, 1, 1 + Math.sin(w.t * 18) * 0.03)
        ctx.globalAlpha = 1
      } })
    }
    list.sort((a, b) => a.y - b.y)
    for (const d of list) d.draw()

    // effects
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
      }
      ctx.globalAlpha = 1
    }

    // warm light overlay + vignette
    const gr = ctx.createRadialGradient(W * 0.6, H * 0.35, 40, W * 0.5, H * 0.5, W * 0.7)
    gr.addColorStop(0, 'rgba(255,220,150,0.06)'); gr.addColorStop(1, 'rgba(20,10,40,0.28)')
    ctx.fillStyle = gr; ctx.fillRect(-2, -2, W + 4, H + 4)

    requestAnimationFrame(frame)
  }

  // ---------------- boot ----------------
  // placeholder so frame() can draw before images arrive
  const blank = document.createElement('canvas'); blank.width = blank.height = 1
  for (const n of imageList) img[n] = blank
  renderText()
  requestAnimationFrame(frame) // title is a DOM overlay; the room renders behind it as soon as it loads
  await palcade.ready()
  onb(1, 'Title shown')

  // load assets with progress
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
  muted = !!S.muted
  updateFish(false); updateFood()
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
    updateFish(false); updateFood(); renderShop(); renderHint()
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
      // catch up on time spent away
      const away = Date.now() - S.lastSeen
      if (away > 5000) { const r = offlineProgress(); if (away > 60 * 1000 && r.n) openWelcome(r) }
    }
  })
  window.addEventListener('pagehide', () => { if (started) save() })

  // debug hook for testing in preview
  window.__neko = { S: () => S, step: (sec) => { const t = Date.now(); for (let i = 0; i < sec; i++) stepSim(t + i * 1000, 1, true) }, fish: (n) => { S.fish += n; updateFish(true); renderShop() }, away: (ms) => { S.lastSeen = Date.now() - ms; const r = offlineProgress(); openWelcome(r); return r } }
})().catch((e) => { console.error(e); throw e })
