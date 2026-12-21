// Chơi hết Chương 1 bằng bot (fast mode) + chụp ảnh. node tools/playtest.cjs <url> <outdir>
const { chromium } = require(process.env.PW || 'playwright-core');
const fs = require('fs');
const url = process.argv[2] || 'http://127.0.0.1:8107/';
const out = process.argv[3] || 'evidence';
fs.mkdirSync(out, { recursive: true });
const exe = require('child_process').execSync('ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-*/chrome-headless-shell | tail -1').toString().trim();
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(url); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + '/01-title.png' });
  const steps = [
    ['start'], ['wait'],
    ['act', 'cua'], ['act', 'chaumai'], ['act', 'den'], ['act', 'bantho'], ['item', 'den'], ['shot', '02-san'],
    ['act', 'cua'], ['act', 'cua'], ['shot', '03-giantho'],
    ['act', 'banthoto'], ['act', 'tran'],
    ['act', 'raBep'], ['act', 'thuoc'], ['act', 'thang'], ['act', 'lu'], ['item', 'so'], ['act', 'thuoc'], ['shot', '04-bep'],
    ['act', 'raGT'], ['act', 'banthoto'],
    ['act', 'raBuong'], ['act', 'guong'], ['act', 'ruong'], ['lockWrong'], ['lock'], ['shot', '05-buong'],
    ['act', 'raGT2'], ['act', 'raBep'], ['act', 'thang'], ['act', 'thang'], ['shot', '06-gac'],
    ['act', 'xa'], ['beam', 3], ['act', 'xa'], ['beam', 6],
    ['act', 'xuong'], ['act', 'cho'],
  ];
  for (const s of steps) {
    const st = await p.evaluate(() => ({ room: game.state && game.state.room, inv: game.state && game.state.inv.join(',') }));
    console.log(s.join(' '), '|', st.room, '|', st.inv);
    if (s[0] === 'start') await p.evaluate(() => { game.fast = true; game.start(false); });
    else if (s[0] === 'wait') await p.waitForFunction(() => { document.getElementById('reader').classList.remove('on'); return game.scene === 'play' && !game.busy; }, null, { timeout: 15000, polling: 200 });
    else if (s[0] === 'act') await p.evaluate((id) => game.act(id), s[1]);
    else if (s[0] === 'item') await p.evaluate((id) => game.item(id), s[1]);
    else if (s[0] === 'lockWrong') await p.evaluate(() => game.lock(['Tài', 'Bệnh', 'Quan', 'Bản']));
    else if (s[0] === 'lock') await p.evaluate(() => game.lock(['Tài', 'Nghĩa', 'Quan', 'Bản']));
    else if (s[0] === 'beam') { await p.evaluate(() => document.getElementById('beam').classList.contains('on') || (() => { throw new Error('beam modal closed'); })()); await p.evaluate((n) => game.beam(n), s[1]); }
    else if (s[0] === 'shot') { await p.evaluate(() => { game.fast = false; }); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${s[1]}.png` }); await p.evaluate(() => { game.fast = true; }); }
    await p.waitForTimeout(120);
  }
  await p.waitForFunction(() => document.getElementById('endCard').classList.contains('on'), null, { timeout: 30000 });
  await p.screenshot({ path: out + '/07-end.png' });
  console.log('END OK. flags=', await p.evaluate(() => Object.keys(game.state.flags).length));
  console.log('ERRORS:', errs.length ? errs : 'none');
  // cảnh ma (giữ khung hình đậm nhất)
  for (const [room, kind, name] of [['buong', 'mirror', '09-scare-mirror'], ['gac', 'carpenter', '10-scare-attic']]) {
    await p.evaluate(([r, k]) => game.peek(r, k), [room, kind]); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/${name}.png` });
  }
  // ảnh hội thoại (chế độ thường)
  await p.evaluate(() => { localStorage.clear(); location.reload(); }); await p.waitForTimeout(1200);
  await p.evaluate(() => game.start(false)); await p.waitForTimeout(500); await p.keyboard.press('Space'); await p.waitForTimeout(3000);
  await p.screenshot({ path: out + '/08-intro.png' });
  await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
