// Bùa Lỗ Ban — âm thanh tạo bằng WebAudio (không cần file). Bật sau lần bấm đầu tiên.
const SFX = (() => {
  let ac = null, master = null, amb = null, muted = localStorage.getItem('blb_mute') === '1', noiseBuf = null;
  function init() {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 6; }
  }
  const now = () => ac.currentTime;
  function noise(dur, f, q, vol, type = 'bandpass', at = 0) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ac.createGain(); const t = now() + at;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.05, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
    return { s, fl, g };
  }
  function tone(f, dur, vol, type = 'sine', at = 0, f2) {
    const o = ac.createOscillator(); o.type = type; const g = ac.createGain(); const t = now() + at;
    o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  const knock = (at) => { tone(90, 0.18, 0.5, 'sine', at, 60); noise(0.08, 900, 2, 0.35, 'bandpass', at); };
  const lib = {
    pickup: () => { tone(660, 0.12, 0.08, 'triangle'); tone(990, 0.18, 0.05, 'triangle', 0.06); },
    locked: () => { noise(0.07, 2500, 4, 0.3); noise(0.07, 2200, 4, 0.25, 'bandpass', 0.12); },
    unlock: () => { noise(0.06, 3000, 5, 0.3); noise(0.25, 1200, 3, 0.25, 'bandpass', 0.1); tone(140, 0.4, 0.15, 'sawtooth', 0.12, 70); },
    creak: () => { const o = ac.createOscillator(); o.type = 'sawtooth'; const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 700; fl.Q.value = 8;
      const g = ac.createGain(); const t = now(); o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(110, t + 0.6); o.frequency.linearRampToValueAtTime(80, t + 1.1);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.15); g.gain.linearRampToValueAtTime(0, t + 1.2);
      o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t + 1.3); },
    wood: () => { knock(0); noise(0.3, 500, 1, 0.15, 'lowpass', 0.03); },
    knock3: () => { knock(0); knock(0.55); knock(1.1); },
    drip: () => { for (let i = 0; i < 4; i++) tone(1400, 0.12, 0.07, 'sine', i * 0.7, 500); },
    dust: () => noise(1.4, 3000, 0.5, 0.12, 'highpass'),
    lid: () => { noise(0.4, 400, 1, 0.3, 'lowpass'); knock(0.35); },
    steps: () => { for (let i = 0; i < 7; i++) { tone(70, 0.15, 0.35, 'sine', i * 0.62, 50); noise(0.1, 300, 1, 0.12, 'lowpass', i * 0.62); } },
    whisper: () => { const n = noise(2.2, 1800, 6, 0.22); n.fl.frequency.setValueAtTime(1200, now()); n.fl.frequency.linearRampToValueAtTime(2600, now() + 1); n.fl.frequency.linearRampToValueAtTime(1500, now() + 2); },
    match: () => { noise(0.25, 4000, 1, 0.35, 'highpass'); noise(0.8, 800, 1, 0.12, 'lowpass', 0.15); },
    fire: () => { noise(3.5, 600, 0.7, 0.25, 'lowpass'); for (let i = 0; i < 18; i++) noise(0.03, 2500, 2, 0.3, 'bandpass', Math.random() * 3.5); },
    slam: () => { for (let i = 0; i < 4; i++) { tone(60, 0.5, 0.6, 'sine', i * 0.09, 35); noise(0.3, 400, 1, 0.4, 'lowpass', i * 0.09); } },
    drone: () => { tone(55, 3, 0.18, 'sawtooth', 0, 52); tone(58.3, 3, 0.14, 'sawtooth', 0, 55); noise(3, 200, 1, 0.15, 'lowpass'); },
    dog: () => { for (let i = 0; i < 4; i++) { tone(320, 0.14, 0.12, 'sawtooth', i * 0.38, 150); noise(0.1, 700, 2, 0.1, 'bandpass', i * 0.38); } },
    dogStop: () => tone(500, 0.5, 0.05, 'sine', 0, 300),
    page: () => noise(0.25, 3500, 1, 0.12, 'highpass'),
    count: () => { tone(110, 1.6, 0.12, 'sine'); noise(1.2, 900, 5, 0.1); },
  };
  function setAmb(kind) {
    if (!ac) return; if (amb && amb.kind === kind) return;
    if (amb) { const old = amb; old.g.gain.linearRampToValueAtTime(0, now() + 1.2); setTimeout(() => old.nodes.forEach(n => { try { n.stop(); } catch (e) {} }), 1500); }
    const g = ac.createGain(); g.gain.value = 0; g.connect(master); g.gain.linearRampToValueAtTime(1, now() + 1.5);
    const nodes = [];
    const wind = ac.createBufferSource(); wind.buffer = noiseBuf; wind.loop = true;
    const wf = ac.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = kind === 'outside' ? 500 : 260;
    const wg = ac.createGain(); wg.gain.value = kind === 'outside' ? 0.16 : 0.09;
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.09; const lg = ac.createGain(); lg.gain.value = 0.06; lfo.connect(lg); lg.connect(wg.gain);
    wind.connect(wf); wf.connect(wg); wg.connect(g); wind.start(); lfo.start(); nodes.push(wind, lfo);
    const hum = ac.createOscillator(); hum.type = 'sine'; hum.frequency.value = kind === 'attic' ? 49 : 41;
    const hg = ac.createGain(); hg.gain.value = kind === 'outside' ? 0.0 : 0.05; hum.connect(hg); hg.connect(g); hum.start(); nodes.push(hum);
    if (kind === 'outside') { // dế kêu
      const c = ac.createOscillator(); c.frequency.value = 4300; const cg = ac.createGain(); cg.gain.value = 0;
      const am = ac.createOscillator(); am.type = 'square'; am.frequency.value = 22; const amg = ac.createGain(); amg.gain.value = 0.012;
      const slow = ac.createOscillator(); slow.frequency.value = 0.6; const sg = ac.createGain(); sg.gain.value = 0.012;
      am.connect(amg); amg.connect(cg.gain); slow.connect(sg); sg.connect(cg.gain);
      c.connect(cg); cg.connect(g); c.start(); am.start(); slow.start(); nodes.push(c, am, slow);
    }
    amb = { kind, g, nodes };
  }
  return {
    init, setAmb,
    play: (n) => { if (!ac) return; if (ac.state === 'suspended') ac.resume(); (lib[n] || (() => {}))(); },
    get muted() { return muted; },
    toggle() { muted = !muted; localStorage.setItem('blb_mute', muted ? '1' : '0'); if (master) master.gain.value = muted ? 0 : 0.9; return muted; },
  };
})();
