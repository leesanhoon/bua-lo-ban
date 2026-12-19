// Bùa Lỗ Ban — engine: canvas 1920x1080, phòng, nhân vật, ánh đèn, hội thoại, túi đồ, câu đố.
(() => {
  const W = 1920, H = 1080;
  const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  const $ = (id) => document.getElementById(id);
  const IMG = {};
  const IMG_LIST = ['san', 'giantho', 'bep', 'buong', 'gac', 'cover', 'ghost_tho', 'ghost_ba', 'minh',
    'i_den', 'i_chia', 'i_diem', 'i_thuoc', 'i_quantai', 'i_bupbe', 'i_so', 'i_dinh'];
  IMG_LIST.forEach((n) => { const im = new Image(); im.onload = () => { IMG[n] = im; }; im.src = 'img/' + n + '.webp?v=__V__'; });

  const SAVE = 'blb_save_v1';
  let S = null; // state lưu được
  const fresh = () => ({ room: 'san', x: 260, flags: {}, inv: ['thu'], t0: Date.now(), played: 0 });
  let busy = false, scene = 'title', sel = null, hover = null, fast = false;
  const P = { x: 260, tx: 260, face: 1, walk: 0, cb: null };
  let fade = 1, fadeTo = 0, flick = 0, scareImg = null, scareT = 0, scareHold = false, dust = [];
  let mouse = { x: -1, y: -1 }, showAll = 0, tPrev = performance.now(), T = 0;

  // ---------- canvas fit ----------
  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const s = Math.min(innerWidth / W, innerHeight / H);
    const wrap = $('stage'); wrap.style.width = W * s + 'px'; wrap.style.height = H * s + 'px';
    wrap.style.setProperty('--u', s);
    cv.width = Math.round(W * s * dpr); cv.height = Math.round(H * s * dpr);
    ctx.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
  }
  addEventListener('resize', fit); fit();
  const toWorld = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };

  // ---------- helpers ----------
  const room = () => ROOMS[S.room];
  const spots = () => room().spots.filter((s) => !s.cond || s.cond(G));
  const hit = (p) => { const l = spots(); for (let i = l.length - 1; i >= 0; i--) { const s = l[i]; if (p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h) return s; } return null; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, fast ? 0 : ms));
  function save() { if (scene === 'play' && S) { S.room_x = P.x; localStorage.setItem(SAVE, JSON.stringify(S)); } }

  // ---------- dialogue ----------
  let sayResolve = null;
  async function say(...lines) {
    for (const [who, text] of lines) {
      if (fast) { log(who + ': ' + text); continue; }
      $('dlgWho').textContent = who || '';
      $('dlg').classList.toggle('narr', !who);
      $('dlgText').textContent = '';
      $('dlg').classList.add('on');
      await typewrite($('dlgText'), text);
      await new Promise((r) => { sayResolve = r; });
    }
    $('dlg').classList.remove('on');
  }
  let typing = null;
  function typewrite(el, text) {
    return new Promise((res) => {
      let i = 0; const step = () => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) { typing = null; res(); } else typing = setTimeout(step, 22); };
      typing = setTimeout(step, 22);
      el._finish = () => { clearTimeout(typing); typing = null; el.textContent = text; res(); };
    });
  }
  function advance() {
    const el = $('dlgText');
    if (typing && el._finish) return el._finish();
    if (sayResolve) { const r = sayResolve; sayResolve = null; r(); }
  }
  const LOG = []; function log(s) { LOG.push(s); if (LOG.length > 400) LOG.shift(); }

  // ---------- inventory ----------
  function renderInv() {
    const box = $('inv'); box.innerHTML = '';
    S.inv.forEach((id) => {
      const it = ITEMS[id]; const b = document.createElement('button');
      b.className = 'slot' + (sel === id ? ' sel' : ''); b.title = it.name; b.dataset.id = id;
      const src = it.img && IMG['i_' + it.img] ? IMG['i_' + it.img].src : null;
      b.innerHTML = (src ? `<img src="${src}" alt="">` : `<span class="glyph">${glyph(id)}</span>`) + `<span class="nm">${it.name}</span>`;
      b.onclick = (e) => { e.stopPropagation(); clickItem(id); };
      box.appendChild(b);
    });
  }
  function glyph(id) {
    const g = { thu: '✉', den: '🜂', denSang: '🜂', diem: '▮', chiaCua: '⚿', chiaGac: '⚿', so: '▤', thuoc: '═', thang: '☷', anh: '▣', quanTai: '⚰' };
    return g[id] || '•';
  }
  async function clickItem(id) {
    if (busy || scene !== 'play') return;
    SFX.play('page');
    if (sel && sel !== id) { // ghép đồ
      const pair = [sel, id].sort().join('+'); sel = null; renderInv();
      if (pair === 'den+diem') return run(lightLamp);
      return run(() => say(['Minh', 'Hai thứ này không dùng chung được.']));
    }
    if (id === 'den' && S.inv.includes('diem')) return run(lightLamp);
    if (id === 'thu') return openReader('thu');
    if (id === 'so') return openReader('so');
    if (id === 'thuoc') return openReader('thuoc');
    if (id === 'anh') return openReader('anh');
    sel = sel === id ? null : id; renderInv();
    hint(sel ? `Đang cầm: ${ITEMS[id].name}. Bấm vào vật cần dùng (chuột phải để bỏ).` : '');
  }
  async function lightLamp() {
    SFX.play('match'); await sleep(500);
    G.drop('den'); G.give('denSang'); G.set('den_sang'); flick = 1;
    await say(['Minh', 'Quẹt que diêm thứ hai mới cháy. Bấc bén lửa.'], ['Minh', 'Vòng sáng nhỏ quá. Phần còn lại của căn nhà như dày thêm.']);
  }
  let hintT = null;
  function hint(t, ms = 0) { const h = $('hint'); h.textContent = t; h.classList.toggle('on', !!t); clearTimeout(hintT); if (ms && t) hintT = setTimeout(() => h.classList.remove('on'), ms); }

  // ---------- readers ----------
  let readerPage = 0, readerKind = null;
  function openReader(kind) {
    readerKind = kind; readerPage = 0; $('reader').classList.add('on'); drawReader();
    if (kind === 'so' && !S.flags.read_so) { S.flags.read_so = 1; save(); }
    if (kind === 'thuoc' && !S.flags.read_thuoc) { S.flags.read_thuoc = 1; save(); }
  }
  function drawReader() {
    const body = $('readerBody'), nav = $('readerNav'); nav.style.display = 'none';
    if (readerKind === 'thu') {
      body.innerHTML = `<div class="paper letter"><p>Minh con,</p><p>Bà yếu lắm rồi, chắc không đợi được con về. Con nghe bà dặn: rằm tháng Bảy này con phải về nhà, một mình. Đừng dẫn ai theo.</p><p>Chìa khoá cửa bà để dưới chậu mai. Sổ của bà bà giấu chỗ nhà mình giữ cái ăn. Đọc sổ trước khi lên gác.</p><p>Con còn một năm. Bà xin lỗi vì không làm xong được.</p><p class="sig">Bà nội</p></div>`;
    } else if (readerKind === 'so') {
      nav.style.display = 'flex';
      body.innerHTML = `<div class="paper book"><div class="pg">Trang ${readerPage + 1}/${NOTEBOOK.length}</div><p>${NOTEBOOK[readerPage]}</p></div>`;
      $('rPrev').disabled = readerPage === 0; $('rNext').disabled = readerPage === NOTEBOOK.length - 1;
    } else if (readerKind === 'thuoc') {
      body.innerHTML = `<div class="ruler-view"><div class="cap">Thước Lỗ Ban của thầy Sáu, đọc từ đầu thước (trái) sang:</div><div class="ruler">${CUNG.map((c, i) => `<div class="cung ${c.good ? 'good' : 'bad'}"><b>${i + 1}</b><span>${c.n}</span></div>`).join('')}</div><div class="cap small">Chữ đỏ là cung tốt, chữ đen là cung xấu.</div></div>`;
    } else if (readerKind === 'anh') {
      body.innerHTML = `<div class="photo"><div class="ph"><div class="man a"></div><div class="man b"></div><div class="scratch"></div></div><p>Ông nội và thầy Sáu, năm 1946. Mặt thầy Sáu bị cào nát.</p></div>`;
    }
  }
  $('rPrev').onclick = (e) => { e.stopPropagation(); if (readerPage > 0) { readerPage--; SFX.play('page'); drawReader(); } };
  $('rNext').onclick = (e) => { e.stopPropagation(); if (readerPage < NOTEBOOK.length - 1) { readerPage++; SFX.play('page'); drawReader(); } };
  $('rClose').onclick = (e) => { e.stopPropagation(); $('reader').classList.remove('on'); };

  // ---------- lock puzzle (rương 4 vòng chữ) ----------
  const lockState = [0, 0, 0, 0];
  function openLock() {
    $('lock').classList.add('on');
    const wheels = $('wheels'); wheels.innerHTML = '';
    lockState.forEach((v, i) => {
      const w = document.createElement('div'); w.className = 'wheel';
      w.innerHTML = `<button class="up" aria-label="Lên">▲</button><div class="val">${CUNG[v].n}</div><button class="dn" aria-label="Xuống">▼</button>`;
      const set = (d) => { lockState[i] = (lockState[i] + d + 8) % 8; w.querySelector('.val').textContent = CUNG[lockState[i]].n; SFX.play('page'); };
      w.querySelector('.up').onclick = (e) => { e.stopPropagation(); set(-1); };
      w.querySelector('.dn').onclick = (e) => { e.stopPropagation(); set(1); };
      wheels.appendChild(w);
    });
  }
  $('lockOk').onclick = (e) => {
    e.stopPropagation();
    if (lockState.every((v, i) => CUNG[v].n === CHEST_CODE[i])) { $('lock').classList.remove('on'); run(() => ROOMS.buong.onChest(G)); }
    else { SFX.play('locked'); $('lock').classList.add('shake'); setTimeout(() => $('lock').classList.remove('shake'), 400); }
  };
  $('lockX').onclick = (e) => { e.stopPropagation(); $('lock').classList.remove('on'); };

  // ---------- beam puzzle (đo xà) ----------
  function openBeam() {
    $('beam').classList.add('on');
    const row = $('notches'); row.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const b = document.createElement('button'); b.className = 'notch'; b.textContent = i + 1;
      b.onclick = (e) => { e.stopPropagation(); $('beam').classList.remove('on'); if (CUNG[i].n === 'Kiếp') run(() => ROOMS.gac.onBeam(G)); else run(() => ROOMS.gac.onBeamWrong(G)); };
      row.appendChild(b);
    }
  }
  $('beamX').onclick = (e) => { e.stopPropagation(); $('beam').classList.remove('on'); };

  // ---------- G: API cho kịch bản ----------
  const G = {
    flag: (k) => !!S.flags[k], set: (k) => { S.flags[k] = 1; },
    has: (id) => S.inv.includes(id),
    give: (id) => { if (!S.inv.includes(id)) S.inv.push(id); SFX.play('pickup'); renderInv(); hint('Nhận: ' + ITEMS[id].name, 2200); },
    drop: (id) => { S.inv = S.inv.filter((x) => x !== id); if (sel === id) sel = null; renderInv(); },
    say, wait: sleep, sfx: (n) => SFX.play(n), flicker: () => { flick = 1; },
    go: async (r, x) => {
      fadeTo = 1; await sleep(450);
      S.room = r; P.x = P.tx = x; P.cb = null; sel = null; renderInv(); hint('');
      SFX.setAmb(ROOMS[r].amb); $('roomName').textContent = ROOMS[r].name; $('roomName').classList.add('on');
      setTimeout(() => $('roomName').classList.remove('on'), 2200);
      fadeTo = 0; await sleep(350);
      if (ROOMS[r].onEnter) await ROOMS[r].onEnter(G);
    },
    useOn: async (item, spotId) => { const s = room().spots.find((q) => q.id === spotId); if (s && s.use && s.use[item]) await s.use[item](G); },
    openLock, openBeam,
    scare: async (kind) => { scareImg = kind; scareT = 0; SFX.play('drone'); await sleep(fast ? 0 : 2300); scareImg = null; },
    drawLadder, drawLamp, drawRuler, ending: () => ending(),
  };

  async function run(fn) {
    if (busy) return; busy = true; document.body.classList.add('busy');
    try { await fn(G); } catch (e) { console.error(e); }
    busy = false; document.body.classList.remove('busy'); save();
  }

  // ---------- input ----------
  function walkTo(x, cb) { const r = room(); P.tx = Math.max(r.minX, Math.min(r.maxX, x)); P.cb = cb || null; }
  function clickWorld(p) {
    if (scene !== 'play' || busy) return;
    const s = hit(p);
    if (s) {
      const item = sel;
      walkTo(s.wx, () => run(async () => {
        P.face = (s.x + s.w / 2) >= P.x ? 1 : -1;
        if (item) { sel = null; renderInv(); hint('');
          if (s.use && s.use[item]) return s.use[item](G);
          return say(['Minh', 'Không được. Dùng ' + ITEMS[item].name.toLowerCase() + ' ở đây chẳng có nghĩa gì.']);
        }
        return s.act(G);
      }));
    } else walkTo(p.x);
  }
  cv.addEventListener('mousemove', (e) => { mouse = toWorld(e); });
  cv.addEventListener('mouseleave', () => { mouse = { x: -1, y: -1 }; });
  cv.addEventListener('contextmenu', (e) => { e.preventDefault(); sel = null; renderInv(); hint(''); });
  $('stage').addEventListener('click', (e) => {
    SFX.init();
    if ($('dlg').classList.contains('on')) return advance();
    if (e.target === cv) clickWorld(toWorld(e));
  });
  addEventListener('keydown', (e) => press(e.code));
  addEventListener('keyup', (e) => { if (e.code === 'ArrowLeft' || e.code === 'KeyA' || e.code === 'ArrowRight' || e.code === 'KeyD') keys[e.code] = 0; if (e.code === 'Space') showAll = 0; });
  const keys = {};
  function press(code) {
    SFX.init();
    if (scene === 'title') { if (code === 'Enter' || code === 'Space') startGame(!!localStorage.getItem(SAVE)); return; }
    if (scene === 'intro' || scene === 'end') { if (code === 'Enter' || code === 'Space' || code === 'Escape') skipCine = true; return; }
    if ($('reader').classList.contains('on')) {
      if (code === 'Escape' || code === 'Enter') $('reader').classList.remove('on');
      if (code === 'ArrowRight') $('rNext').click(); if (code === 'ArrowLeft') $('rPrev').click(); return;
    }
    if ($('lock').classList.contains('on') || $('beam').classList.contains('on')) { if (code === 'Escape') { $('lock').classList.remove('on'); $('beam').classList.remove('on'); } return; }
    if ($('dlg').classList.contains('on')) { if (code === 'Enter' || code === 'Space' || code === 'KeyE') advance(); return; }
    if (code === 'KeyM') { $('mute').textContent = SFX.toggle() ? 'Âm thanh: tắt' : 'Âm thanh: bật'; return; }
    if (code === 'Escape') return toggleMenu();
    if (busy) return;
    if (code === 'ArrowLeft' || code === 'KeyA' || code === 'ArrowRight' || code === 'KeyD') { keys[code] = 1; return; }
    if (code === 'Space') { showAll = 1; return; }
    if (code === 'KeyE' || code === 'Enter') {
      let best = null, bd = 1e9; spots().forEach((s) => { const d = Math.abs(s.wx - P.x); if (d < bd) { bd = d; best = s; } });
      if (best && bd < 260) clickWorld({ x: best.x + best.w / 2, y: best.y + best.h / 2 });
    }
  }
  function toggleMenu(force) { const m = $('menu'); const on = force !== undefined ? force : !m.classList.contains('on'); m.classList.toggle('on', on); }
  $('mResume').onclick = (e) => { e.stopPropagation(); toggleMenu(false); };
  $('mute').onclick = (e) => { e.stopPropagation(); $('mute').textContent = SFX.toggle() ? 'Âm thanh: tắt' : 'Âm thanh: bật'; };
  $('mTitle').onclick = (e) => { e.stopPropagation(); toggleMenu(false); save(); toTitle(); };
  $('btnMenu').onclick = (e) => { e.stopPropagation(); toggleMenu(); };

  // ---------- title / intro / ending ----------
  let skipCine = false;
  function toTitle() {
    scene = 'title'; document.body.dataset.scene = 'title';
    $('bCont').style.display = localStorage.getItem(SAVE) ? '' : 'none';
  }
  $('bNew').onclick = (e) => { e.stopPropagation(); SFX.init(); startGame(false); };
  $('bCont').onclick = (e) => { e.stopPropagation(); SFX.init(); startGame(true); };
  async function cine(lines, cls) {
    const box = $('cine'); box.className = 'on ' + (cls || ''); skipCine = false;
    for (const l of lines) {
      if (skipCine) break;
      box.innerHTML = `<p>${l}</p>`; await sleep(80); box.querySelector('p').classList.add('in');
      const dur = fast ? 0 : 1400 + l.length * 45; const t0 = performance.now();
      while (performance.now() - t0 < dur && !skipCine) await new Promise((r) => setTimeout(r, 50));
      if (l.startsWith('“Một') ) SFX.play('count');
      box.querySelector('p').classList.remove('in'); await sleep(600);
    }
    box.className = '';
  }
  async function startGame(cont) {
    let loaded = null; try { loaded = JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) {}
    S = cont && loaded ? loaded : fresh();
    if (!cont) localStorage.removeItem(SAVE);
    sel = null; renderInv();
    if (!cont || !loaded) {
      scene = 'intro'; document.body.dataset.scene = 'intro'; SFX.setAmb('outside');
      await cine(INTRO);
    }
    scene = 'play'; document.body.dataset.scene = 'play';
    P.x = P.tx = S.room_x || ROOMS[S.room].startX; fade = 1; fadeTo = 0;
    SFX.setAmb(room().amb); $('roomName').textContent = room().name;
    if (!cont || !loaded) run(async () => {
      await sleep(400); openReader('thu');
      await new Promise((r) => { const iv = setInterval(() => { if (!$('reader').classList.contains('on')) { clearInterval(iv); r(); } }, 100); });
      await say(['', 'Bấm chuột để đi và xem đồ vật. Giữ phím Cách (Space) để thấy những chỗ có thể xem. Đồ nhặt được nằm ở thanh dưới.']);
      await room().onEnter(G);
    });
  }
  async function ending() {
    S.flags.ending = 1; G.drop('quanTai'); SFX.play('match'); await sleep(400); SFX.play('fire');
    fireT = 1; await sleep(1800);
    scene = 'end'; document.body.dataset.scene = 'end';
    await cine(ENDING.slice(0, 5)); SFX.play('slam');
    await cine(ENDING.slice(5));
    const mins = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    $('endStats').textContent = `Thời gian: ${mins} phút`;
    S.flags.ch1_done = 1; localStorage.setItem(SAVE, JSON.stringify(S)); localStorage.setItem('blb_ch1_done', '1');
    $('endCard').classList.add('on');
  }
  $('endTitle').onclick = (e) => { e.stopPropagation(); $('endCard').classList.remove('on'); localStorage.removeItem(SAVE); toTitle(); };
  let fireT = 0;

  // ---------- drawing ----------
  function drawLadder(c, x, top, bottom) {
    c.save(); c.strokeStyle = '#6b5636'; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 50, bottom); c.lineTo(x - 34, top); c.moveTo(x + 50, bottom); c.lineTo(x + 34, top); c.stroke();
    c.lineWidth = 8; for (let y = bottom - 60; y > top + 20; y -= 85) { const k = (bottom - y) / (bottom - top) * 16; c.beginPath(); c.moveTo(x - 50 + k, y); c.lineTo(x + 50 - k, y); c.stroke(); }
    c.restore();
  }
  function drawLamp(c, x, y) { // đèn dầu treo ở hiên, chưa lấy
    c.save(); c.translate(x, y);
    c.strokeStyle = '#2a2219'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 40); c.stroke();
    c.fillStyle = '#6e5228'; c.beginPath(); c.ellipse(0, 112, 26, 13, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(210,200,170,.28)'; c.beginPath(); c.ellipse(0, 80, 17, 32, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(230,220,190,.45)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#4b3a1f'; c.fillRect(-18, 40, 36, 8);
    const g = c.createRadialGradient(0, 80, 0, 0, 80, 60); g.addColorStop(0, 'rgba(255,210,140,.12)'); g.addColorStop(1, 'rgba(255,210,140,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 80, 60, 0, 7); c.fill();
    c.restore();
  }
  function drawRuler(c, x, y, w) { // thước Lỗ Ban treo trên vách
    c.save(); c.translate(x, y); c.rotate(-0.03);
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(4, 8, w, 34);
    const g = c.createLinearGradient(0, 0, 0, 34); g.addColorStop(0, '#a47b45'); g.addColorStop(1, '#6d4c25');
    c.fillStyle = g; c.fillRect(0, 0, w, 34); c.strokeStyle = '#2f1f0e'; c.lineWidth = 2; c.strokeRect(0, 0, w, 34);
    for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(i * w / 8, 0); c.lineTo(i * w / 8, 34); c.stroke(); }
    for (let i = 0; i < 8; i++) { c.fillStyle = CUNG[i].good ? '#8e1a10' : '#1a1210'; c.fillRect(i * w / 8 + w / 16 - 6, 9, 12, 16); }
    c.strokeStyle = '#2a2219'; c.lineWidth = 2; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, -18); c.stroke();
    c.restore();
  }
  function fallbackBg(r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    const pal = { san: ['#0b1622', '#1b2a33', '#2a2a24'], giantho: ['#170d08', '#2b1a10', '#1a110b'], bep: ['#120c08', '#24180f', '#16100b'], buong: ['#0f0d10', '#221a1a', '#140f0e'], gac: ['#0b0a0a', '#1d1712', '#120d0a'] }[S.room];
    g.addColorStop(0, pal[0]); g.addColorStop(0.75, pal[1]); g.addColorStop(1, pal[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, r.floor, W, H - r.floor);
    spots().forEach((s) => { ctx.fillStyle = s.door ? 'rgba(0,0,0,.55)' : 'rgba(120,90,60,.25)'; ctx.fillRect(s.x, s.y, s.w, s.h); });
  }
  const PH = { san: 330, giantho: 340, bep: 330, buong: 340, gac: 300 }; // chiều cao nhân vật theo phối cảnh từng phòng
  function drawPlayer() {
    if (IMG.minh) return drawPlayerSprite();
    drawPlayerCode();
  }
  function drawPlayerSprite() {
    const r = room(), im = IMG.minh, h = PH[S.room] || 330, w = im.width / im.height * h;
    const moving = Math.abs(P.tx - P.x) > 2, bob = moving ? Math.abs(Math.sin(P.walk)) * 6 : Math.sin(T * 1.6) * 1.2;
    ctx.save(); ctx.translate(P.x, r.floor);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.42, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(P.face, 1); ctx.translate(0, -bob);
    if (moving) ctx.rotate(Math.sin(P.walk) * 0.012);
    ctx.filter = 'brightness(.82) saturate(.8)';
    if (S.inv.includes('denSang')) ctx.drawImage(im, -w / 2, -h, w, h);
    else { // chưa có đèn: che cây đèn trong tay
      ctx.save(); ctx.beginPath(); ctx.rect(-w, -h * 1.1, w * 2, h * 1.2); ctx.rect(w * 0.5, -h * 0.575, -w * 0.24, h * 0.21); ctx.clip('evenodd');
      ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
    }
    ctx.filter = 'none';
    if (S.inv.includes('denSang')) { // ngọn lửa ở bóng đèn trong tay
      const fl = 1 + Math.sin(T * 23) * 0.1 + Math.sin(T * 7.3) * 0.08, lx = LAMP.x * w, ly = -LAMP.y * h;
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 40 * fl); g.addColorStop(0, 'rgba(255,200,110,.9)'); g.addColorStop(1, 'rgba(255,150,50,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, 40 * fl, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffe2a6'; ctx.beginPath(); ctx.ellipse(lx, ly, 4 * fl, 9 * fl, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  const LAMP = { x: 0.38, y: 0.46 }; // vị trí ngọn lửa trên sprite (tỉ lệ từ tâm-ngang, từ chân lên)
  function drawPlayerCode() {
    const r = room(), x = P.x, y = r.floor, f = P.face, sw = Math.sin(P.walk) * (Math.abs(P.tx - P.x) > 2 ? 1 : 0);
    const k = 1.0; ctx.save(); ctx.translate(x, y); ctx.scale(f * k, k);
    // bóng
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 12, 0, 0, Math.PI * 2); ctx.fill();
    const bob = Math.abs(Math.sin(P.walk)) * 4;
    ctx.translate(0, -bob);
    // chân
    ctx.strokeStyle = '#1d1f24'; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -150); ctx.lineTo(-8 + sw * 22, -10); ctx.moveTo(8, -150); ctx.lineTo(6 - sw * 22, -10); ctx.stroke();
    ctx.fillStyle = '#121316'; ctx.beginPath(); ctx.ellipse(-4 + sw * 22, -6, 18, 8, 0, 0, 7); ctx.ellipse(10 - sw * 22, -6, 18, 8, 0, 0, 7); ctx.fill();
    // thân (áo sơ mi bạc màu)
    const bg = ctx.createLinearGradient(-30, -300, 30, -140); bg.addColorStop(0, '#6d6a5e'); bg.addColorStop(1, '#3d3b35');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-30, -290); ctx.quadraticCurveTo(-36, -200, -26, -142); ctx.lineTo(28, -142); ctx.quadraticCurveTo(36, -210, 30, -290); ctx.quadraticCurveTo(0, -300, -30, -290); ctx.fill();
    // tay sau
    ctx.strokeStyle = '#4a4740'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-20, -280); ctx.lineTo(-26 - sw * 14, -200); ctx.lineTo(-22 - sw * 16, -150); ctx.stroke();
    // đầu
    ctx.fillStyle = '#b08b6e'; ctx.beginPath(); ctx.ellipse(4, -322, 24, 29, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#16120f'; ctx.beginPath(); ctx.ellipse(0, -336, 27, 20, -0.1, Math.PI, 0); ctx.fill(); ctx.fillRect(-26, -340, 14, 30);
    ctx.fillStyle = '#2a1e18'; ctx.fillRect(16, -326, 5, 3);
    // tay trước cầm đèn
    const lamp = S.inv.includes('denSang');
    ctx.strokeStyle = '#5a5649'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(18, -280); ctx.lineTo(42, -215); ctx.lineTo(lamp ? 70 : 30 + sw * 14, lamp ? -232 : -150); ctx.stroke();
    if (lamp) {
      ctx.save(); ctx.translate(78, -230);
      ctx.strokeStyle = '#3a3226'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 12); ctx.stroke();
      ctx.fillStyle = '#7a5d2e'; ctx.beginPath(); ctx.ellipse(0, 46, 16, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(220,210,180,.35)'; ctx.beginPath(); ctx.ellipse(0, 28, 10, 18, 0, 0, 7); ctx.fill();
      const fl = 1 + Math.sin(T * 23) * 0.1 + Math.sin(T * 7.3) * 0.08;
      ctx.fillStyle = '#ffd58a'; ctx.beginPath(); ctx.ellipse(0, 30, 4 * fl, 9 * fl, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function lampPos() { if (!S) return { x: W * 0.3, y: H * 0.6 }; if (IMG.minh) { const h = PH[S.room] || 330, w = IMG.minh.width / IMG.minh.height * h; return { x: P.x + P.face * LAMP.x * w, y: room().floor - LAMP.y * h }; } return { x: P.x + P.face * 78, y: room().floor - 200 }; }
  function drawDark() {
    const r = room(); const lamp = S.inv.includes('denSang');
    let d = r.dark; if (flick > 0) d = Math.min(0.97, d + flick * 0.3 * (Math.random() > 0.5 ? 1 : 0.2));
    const lp = lampPos();
    const fl = 1 + Math.sin(T * 11) * 0.03 + Math.sin(T * 4.1) * 0.04 - flick * 0.4 * Math.random();
    // lớp tối
    ctx.save();
    const rad = (lamp ? 560 : 260) * fl;
    const g = ctx.createRadialGradient(lp.x, lp.y, 30, lp.x, lp.y, rad);
    g.addColorStop(0, `rgba(4,3,6,${d * 0.05})`); g.addColorStop(0.45, `rgba(4,3,6,${d * 0.45})`); g.addColorStop(1, `rgba(4,3,6,${d})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (lamp) { ctx.globalCompositeOperation = 'lighter';
      const w = ctx.createRadialGradient(lp.x, lp.y, 0, lp.x, lp.y, 420 * fl); w.addColorStop(0, 'rgba(255,170,80,.20)'); w.addColorStop(1, 'rgba(255,140,60,0)');
      ctx.fillStyle = w; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    // vignette
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }
  function drawDust(dt) {
    if (dust.length < 70) dust.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 8, vy: -2 - Math.random() * 6, a: Math.random() * 0.5, s: 1 + Math.random() * 2.5 });
    const lp = lampPos();
    dust.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt + Math.sin(T + p.s) * 0.1; if (p.y < -5) p.y = H + 5;
      const near = Math.max(0, 1 - Math.hypot(p.x - lp.x, p.y - lp.y) / 600);
      ctx.fillStyle = `rgba(255,225,180,${p.a * (0.15 + near)})`; ctx.fillRect(p.x, p.y, p.s, p.s); });
  }
  function drawScare() {
    if (!scareImg) return; if (!scareHold) scareT += 1 / 60;
    const a = Math.min(1, scareT * 1.2) * (scareT > 1.4 ? Math.max(0, 1 - (scareT - 1.4) * 2) : 1);
    ctx.save(); ctx.globalAlpha = a * 0.5;
    if (scareImg === 'carpenter') { const im = IMG.ghost_tho; const x = 1620, y = room().floor;
      if (im) { const h = 330, w = im.width / im.height * h; ctx.filter = 'brightness(.6) contrast(1.1)'; ctx.drawImage(im, x - w / 2, y - h, w, h); }
      else { ctx.fillStyle = '#0d0f10'; ctx.beginPath(); ctx.ellipse(x, y - 330, 24, 30, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 30, y - 300, 60, 300); } }
    if (scareImg === 'mirror') { const s = room().spots.find((q) => q.id === 'guong'); const im = IMG.ghost_ba;
      ctx.beginPath(); ctx.ellipse(676, 545, 56, 82, 0, 0, Math.PI * 2); ctx.clip();
      if (im) { const h = 400, w = im.width / im.height * h; ctx.filter = 'brightness(.7) blur(1.5px)'; ctx.drawImage(im, 668 - w / 2, 478, w, h); }
      else { ctx.fillStyle = '#ddd'; ctx.beginPath(); ctx.ellipse(s.x + s.w / 2, s.y + s.h * 0.4, 30, 38, 0, 0, 7); ctx.fill(); } }
    ctx.restore();
  }
  function drawHotspots() {
    const p = mouse; hover = (!busy && p.x >= 0) ? hit(p) : null;
    cv.style.cursor = hover ? 'pointer' : 'default';
    spots().forEach((s) => {
      const on = showAll || hover === s;
      if (!on) return;
      const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
      const pulse = 0.5 + 0.5 * Math.sin(T * 4);
      ctx.save();
      ctx.strokeStyle = `rgba(255,220,160,${0.35 + pulse * 0.4})`; ctx.lineWidth = 2;
      if (s.door) { ctx.fillStyle = 'rgba(255,220,160,.8)'; ctx.font = '600 44px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(s.arrow === 'down' ? '▼' : s.arrow === 'up' ? '▲' : (cx < W / 2 ? '◀' : '▶'), cx, cy); }
      else { ctx.beginPath(); ctx.arc(cx, cy, 10 + pulse * 6, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,220,160,.9)'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 7); ctx.fill(); }
      if (hover === s || showAll) {
        ctx.font = '600 30px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
        const label = (sel ? 'Dùng ' + ITEMS[sel].name.toLowerCase() + ' lên ' + s.name.toLowerCase() : s.name);
        const tw = ctx.measureText(label).width + 36; let ly = Math.max(60, s.y - 30); let lx = Math.min(W - tw / 2 - 10, Math.max(tw / 2 + 10, cx));
        ctx.fillStyle = 'rgba(8,6,6,.82)'; roundRect(lx - tw / 2, ly - 30, tw, 46, 10); ctx.fill();
        ctx.strokeStyle = 'rgba(255,220,160,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#f3e3c4'; ctx.fillText(label, lx, ly + 2);
      }
      ctx.restore();
    });
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  function frame(now) {
    const dt = Math.min(0.05, (now - tPrev) / 1000); tPrev = now; T += dt;
    if (scene === 'play' || scene === 'end') {
      // movement
      if (!busy) { const kd = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0); if (kd) { P.cb = null; const r = room(); P.tx = Math.max(r.minX, Math.min(r.maxX, P.x + kd * 40)); } }
      const dx = P.tx - P.x, sp = 330 * dt;
      if (Math.abs(dx) > 2) { P.face = Math.sign(dx); P.x += Math.sign(dx) * Math.min(Math.abs(dx), sp); P.walk += dt * 9; }
      else { P.x = P.tx; P.walk = 0; if (P.cb) { const c = P.cb; P.cb = null; c(); } }
      const r = room(); const bg = IMG[r.bg];
      if (bg) ctx.drawImage(bg, 0, 0, W, H); else fallbackBg(r);
      if (r.draw) r.draw(G, ctx);
      drawPlayer();
      if (fireT > 0 && S.room === 'bep') { fireT += dt; const s = room().spots.find((q) => q.id === 'cho'); const cx = s.x + s.w / 2, cy = s.y + s.h * 0.6;
        for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(255,${120 + Math.random() * 100},40,${0.3 + Math.random() * 0.4})`; ctx.beginPath(); ctx.ellipse(cx + (Math.random() - 0.5) * 120, cy - Math.random() * 120, 14 + Math.random() * 20, 30 + Math.random() * 40, 0, 0, 7); ctx.fill(); } }
      drawDark(); drawScare(); drawDust(dt);
      if (fireT > 0 && S.room === 'bep') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const s = room().spots.find((q) => q.id === 'cho'); const g = ctx.createRadialGradient(s.x + s.w / 2, s.y + s.h * 0.6, 0, s.x + s.w / 2, s.y + s.h * 0.6, 700); g.addColorStop(0, 'rgba(255,120,40,.35)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      if (scene === 'play') drawHotspots();
      flick = Math.max(0, flick - dt * 1.2);
    } else {
      ctx.fillStyle = '#050405'; ctx.fillRect(0, 0, W, H);
      if (scene === 'title' && IMG.cover) { ctx.globalAlpha = 0.9; ctx.drawImage(IMG.cover, 0, 0, W, H); ctx.globalAlpha = 1;
        const g = ctx.createLinearGradient(0, 0, W * 0.6, 0); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      if (scene === 'title') drawDust(dt);
    }
    fade += (fadeTo - fade) * Math.min(1, dt * 8);
    if (fade > 0.01) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H); }
    requestAnimationFrame(frame);
  }

  // ---------- test hooks ----------
  window.game = {
    get scene() { return scene; }, get state() { return S; }, get busy() { return busy; }, get player() { return P; }, LOG,
    set fast(v) { fast = v; }, press,
    // bot: đi tới & tương tác một điểm (đợi xong)
    async act(id, item) {
      const s = spots().find((q) => q.id === id); if (!s) throw new Error('no spot ' + id + ' in ' + S.room);
      if (item) { sel = item; }
      P.x = P.tx = s.wx; clickWorld({ x: s.x + s.w / 2, y: s.y + s.h / 2 });
      await new Promise((r) => setTimeout(r, 30)); while (busy || P.cb) await new Promise((r) => setTimeout(r, 20));
    },
    async item(id) { await clickItem(id); while (busy) await new Promise((r) => setTimeout(r, 20)); $('reader').classList.remove('on'); },
    async lock(code) { code.forEach((n, i) => { lockState[i] = CUNG.findIndex((c) => c.n === n); }); $('lockOk').click(); await new Promise((r) => setTimeout(r, 30)); while (busy) await new Promise((r) => setTimeout(r, 20)); },
    async beam(n) { $('notches').children[n - 1].click(); await new Promise((r) => setTimeout(r, 30)); while (busy) await new Promise((r) => setTimeout(r, 20)); },
    start: (cont) => startGame(cont), spots: () => spots().map((s) => s.id),
    peek(room, kind) { $('endCard').classList.remove('on'); scene = 'play'; document.body.dataset.scene = 'play'; $('cine').className = ''; $('reader').classList.remove('on'); $('dlg').classList.remove('on'); S.room = room; P.x = P.tx = ROOMS[room].startX; if (!S.inv.includes('denSang')) S.inv.push('denSang'); scareImg = kind; scareT = 1.0; scareHold = true; },
  };

  toTitle(); requestAnimationFrame(frame);
  if (/[?&]fast=1/.test(location.search)) fast = true;
})();
