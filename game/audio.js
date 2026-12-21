// Bùa Lỗ Ban — âm thanh: file ghi âm thật (CC0, Freesound — xem audio/CREDITS.md); WebAudio tự tạo chỉ dùng khi file chưa tải xong.
const SFX = (() => {
  let ac = null, master = null, muted = localStorage.getItem('blb_mute') === '1', noiseBuf = null;
  const BUF = {}, LOADING = {};
  const FILES = {
    pickup: 'sfx_pickup', locked: 'sfx_locked', unlock: 'sfx_unlock', creak: 'sfx_creak_floor_1', creak2: 'sfx_creak_floor_2',
    wood: 'sfx_creak_floor_3', knock3: 'sfx_knock3', drip: 'sfx_drip', lid: 'sfx_lid', steps: 'sfx_steps_upstairs',
    whisper: 'sfx_whisper_1', whisper2: 'sfx_whisper_2', match: 'sfx_match', slam: 'sfx_door_slam', dog: 'sfx_dog_bark',
    page: 'sfx_page', count: 'sfx_gong', bell: 'sfx_bell', mo: 'sfx_mo', breath: 'sfx_breath', sigh: 'sfx_sigh',
    door: 'sfx_door_creak', bowl: 'sfx_bowl',
  };
  const LOOPS = {
    crickets: 'amb_night_crickets', frogs: 'amb_night_frogs', room: 'amb_house_room', hwind: 'amb_house_wind',
    awind: 'amb_attic_wind', rain: 'amb_rain_roof', well: 'amb_well_drip', fire: 'loop_fire', lamp: 'loop_lamp',
    dread1: 'mus_dread_1', dread2: 'mus_dread_2',
  };
  // lớp âm nền của từng khu: [tên loop, âm lượng]
  const AMB = {
    outside: [['crickets', 0.5], ['frogs', 0.22], ['dread2', 0.16]],
    inside: [['room', 0.55], ['hwind', 0.2], ['dread2', 0.22]],
    attic: [['awind', 0.4], ['room', 0.3], ['dread1', 0.3]],
    shed: [['hwind', 0.35], ['room', 0.4], ['dread2', 0.2]],
    garden: [['crickets', 0.3], ['awind', 0.3], ['dread1', 0.35]],
    river: [['frogs', 0.5], ['well', 0.22], ['dread2', 0.3]],
    rain: [['rain', 0.55], ['room', 0.3], ['dread1', 0.3]],
  };
  const STEPS = { wood: ['sfx_step_wood_1', 'sfx_step_wood_2', 'sfx_step_wood_3', 'sfx_step_wood_4'], dirt: ['sfx_step_dirt_1', 'sfx_step_dirt_2', 'sfx_step_dirt_3', 'sfx_step_dirt_4'] };

  function load(name) {
    if (BUF[name] || LOADING[name] || !ac) return;
    LOADING[name] = fetch('audio/' + name + '.ogg?v=__V__').then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((b) => new Promise((res, rej) => ac.decodeAudioData(b, res, rej))).then((buf) => { BUF[name] = buf; }).catch(() => {});
    return LOADING[name];
  }
  function init() {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 6; }
    Object.values(FILES).forEach(load); STEPS.wood.concat(STEPS.dirt).forEach(load);
    Object.values(LOOPS).forEach(load);
  }
  const now = () => ac.currentTime;
  function playBuf(name, vol = 1, rate = 1) {
    const buf = BUF[name]; if (!buf) return false;
    const s = ac.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate;
    const g = ac.createGain(); g.gain.value = vol; s.connect(g); g.connect(master); s.start(); return true;
  }
  // --- synth dự phòng (khi file chưa tải xong) ---
  function noise(dur, f, q, vol, type = 'bandpass', at = 0) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ac.createGain(); const t = now() + at;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.05, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
  }
  function tone(f, dur, vol, type = 'sine', at = 0, f2) {
    const o = ac.createOscillator(); o.type = type; const g = ac.createGain(); const t = now() + at;
    o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  const knock = (at) => { tone(90, 0.18, 0.5, 'sine', at, 60); noise(0.08, 900, 2, 0.35, 'bandpass', at); };
  const SYN = {
    pickup: () => tone(660, 0.12, 0.06, 'triangle'), locked: () => noise(0.07, 2500, 4, 0.3), unlock: () => noise(0.25, 1200, 3, 0.25),
    wood: () => knock(0), knock3: () => { knock(0); knock(0.55); knock(1.1); }, drip: () => tone(1400, 0.12, 0.07, 'sine', 0, 500),
    dust: () => noise(1.4, 3000, 0.5, 0.12, 'highpass'), whisper: () => noise(2.2, 1800, 6, 0.22), match: () => noise(0.25, 4000, 1, 0.35, 'highpass'),
    slam: () => { for (let i = 0; i < 3; i++) tone(60, 0.5, 0.6, 'sine', i * 0.09, 35); }, page: () => noise(0.25, 3500, 1, 0.12, 'highpass'),
    count: () => tone(110, 1.6, 0.12, 'sine'), dogStop: () => {},
    drone: () => { tone(55, 3, 0.14, 'sawtooth', 0, 52); tone(58.3, 3, 0.1, 'sawtooth', 0, 55); noise(3, 200, 1, 0.12, 'lowpass'); },
  };
  const VOL = { pickup: 0.5, page: 0.6, steps: 0.9, whisper: 0.8, whisper2: 0.6, bell: 0.7, count: 0.7, dog: 0.6, breath: 0.9, sigh: 0.7, mo: 0.8 };
  function oneLoop(k, vol, secs) { // phát một loop vài giây rồi tắt dần
    const buf = BUF[LOOPS[k]]; if (!buf) { noise(secs, 600, 0.7, 0.25, 'lowpass'); return; }
    const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; const g = ac.createGain();
    g.gain.setValueAtTime(0, now()); g.gain.linearRampToValueAtTime(vol, now() + 0.4); g.gain.linearRampToValueAtTime(vol, now() + secs - 1.5); g.gain.linearRampToValueAtTime(0, now() + secs);
    s.connect(g); g.connect(master); s.start(); s.stop(now() + secs + 0.1);
  }
  function play(n) {
    if (!ac) return; if (ac.state === 'suspended') ac.resume();
    if (n === 'drone') { SYN.drone(); playBuf('sfx_breath', 0.5); return; }
    if (n === 'fire') { oneLoop('fire', 0.9, 6); return; }
    if (n === 'whisper' && Math.random() < 0.4) n = 'whisper2';
    if (n === 'dust' || n === 'dogStop') { SYN[n](); return; }
    const f = FILES[n]; if (f && playBuf(f, VOL[n] || 0.9)) return;
    (SYN[n] || (() => {}))();
  }
  // --- âm nền: mỗi lớp là một loop, đổi khu thì crossfade ---
  const layers = {}; let ambKind = null, lampOn = false;
  function layer(k, vol) {
    let L = layers[k];
    if (!L) {
      if (!vol) return;
      const buf = BUF[LOOPS[k]]; if (!buf) { load(LOOPS[k]); return; }
      const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; const g = ac.createGain(); g.gain.value = 0;
      s.connect(g); g.connect(master); s.start(0, Math.random() * buf.duration); L = layers[k] = { s, g, v: 0 };
    }
    if (L.v === vol) return; L.v = vol;
    L.g.gain.cancelScheduledValues(now()); L.g.gain.setValueAtTime(L.g.gain.value, now()); L.g.gain.linearRampToValueAtTime(vol, now() + 1.6);
  }
  function apply() {
    if (!ac) return;
    const want = {}; (AMB[ambKind] || []).forEach(([k, v]) => { want[k] = v; });
    if (lampOn) want.lamp = 0.2;
    Object.keys(LOOPS).forEach((k) => { if (k !== 'fire') layer(k, want[k] || 0); });
  }
  setInterval(() => { if (ac && ambKind) apply(); }, 2000); // loop tải xong muộn thì tự vào
  let lastStep = 0;
  return {
    init, play,
    setAmb(kind) { ambKind = kind; apply(); },
    setLamp(on) { lampOn = on; apply(); },
    step(surface) { if (!ac || muted) return; const t = performance.now(); if (t - lastStep < 400) return; lastStep = t; const l = STEPS[surface] || STEPS.wood; playBuf(l[Math.floor(Math.random() * l.length)], 0.3, 0.9 + Math.random() * 0.2); },
    get loaded() { return Object.keys(BUF).length; },
    get muted() { return muted; },
    toggle() { muted = !muted; localStorage.setItem('blb_mute', muted ? '1' : '0'); if (master) master.gain.value = muted ? 0 : 0.9; return muted; },
  };
})();
