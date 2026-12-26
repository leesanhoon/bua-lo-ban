// Chơi hết 7 chương + cả 3 kết thúc bằng bot (fast mode) + chụp ảnh. node tools/playtest.cjs <url> <outdir>
const { chromium } = require(process.env.PW || 'playwright-core');
const fs = require('fs');
const url = process.argv[2] || 'http://127.0.0.1:8109/';
const out = process.argv[3] || 'evidence';
fs.mkdirSync(out, { recursive: true });
const exe = require('child_process').execSync('ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-*/chrome-headless-shell | tail -1').toString().trim();
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const touch = process.argv[4] === 'phone';
  const p = await (await b.newContext(touch ? { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } : { viewport: { width: 1920, height: 1080 } })).newPage(); const ui = require('./real-ui.cjs')(p, touch);
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(url); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + '/01-title.png' });
  const idle = () => p.waitForFunction(() => game.scene === 'play' && !game.busy && !document.getElementById('cine').classList.contains('on'), null, { timeout: 30000, polling: 100 });
  const steps = [
    ['start'], ['wait'],
    // Chương 1
    ['act', 'cua'], ['act', 'chaumai'], ['act', 'den'], ['act', 'bantho'], ['item', 'den'], ['shot', '02-san'],
    ['act', 'cua'], ['act', 'cua'], ['shot', '03-giantho'],
    ['act', 'banthoto'], ['act', 'tran'],
    ['act', 'raBep'], ['act', 'thuoc'], ['act', 'thang'], ['act', 'lu'], ['item', 'so'], ['act', 'thuoc'], ['shot', '04-bep'],
    ['act', 'raGT'], ['act', 'banthoto'],
    ['act', 'raBuong'], ['act', 'guong'], ['act', 'ruong'], ['lockWrong'], ['lock'], ['shot', '05-buong'],
    ['act', 'raGT2'], ['act', 'raBep'], ['act', 'thang'], ['act', 'thang'], ['shot', '06-gac'],
    ['act', 'xa'], ['beam', 3], ['act', 'xa'], ['beam', 6],
    ['act', 'xuong'], ['act', 'cho'], ['idle'], ['expectCh', 2], ['shot', '07-ch2'],
    // Chương 2: đinh ngược ở ngạch cửa -> kìm ở nhà kho -> giếng
    ['act', 'ngach'], ['act', 'raSan'], ['act', 'raKho'], ['wheels', [1, 9, 4, 5]], ['close'], ['act', 'raKho'], ['wheels', [1, 9, 4, 6]], ['act', 'raKho'], ['shot', '11-kho'],
    ['act', 'kimVach'], ['act', 'cuocVach'], ['act', 'hop'], ['act', 'raSan2'], ['act', 'cua'], ['act', 'ngach'], ['act', 'raSan'], ['act', 'gieng'], ['idle'], ['expectCh', 3],
    // Chương 3: dao ở bếp -> rạch gối -> đốt tóc trên bàn thờ
    ['act', 'cua'], ['act', 'raBuong'], ['act', 'guong'], ['act', 'giuong'], ['act', 'raGT2'], ['act', 'raBep'], ['act', 'dao'], ['act', 'raGT'], ['act', 'raBuong'], ['act', 'giuong'],
    ['act', 'raGT2'], ['act', 'banthoto'], ['idle'], ['expectCh', 4],
    // Chương 4: cuốc tro bếp -> bát úp + gạo -> dâng bàn thờ -> sổ cái
    ['act', 'raBep'], ['act', 'cho'], ['act', 'lu'], ['item', 'gao'], ['act', 'raGT'], ['act', 'banthoto'], ['idle'], ['expectCh', 5],
    // Chương 5: tiền dưới đáy rương, nhang, đồ nghề + hình nhân -> đốt
    ['act', 'raBuong'], ['act', 'ruong'], ['act', 'raGT2'], ['act', 'raSan'], ['act', 'bantho'], ['act', 'raKho'], ['act', 'hop'], ['beam', 7], ['act', 'hop'], ['beam', 2],
    ['act', 'raSan2'], ['act', 'cua'], ['act', 'raBep'], ['act', 'cho'], ['idle'], ['expectCh', 6],
    // Chương 6: vườn sau, cọc tre trong mộ cha -> đốt
    ['act', 'raGT'], ['act', 'raSan'], ['act', 'raVuon'], ['shot', '12-vuon'], ['act', 'moKhai'], ['act', 'moTam'],
    ['act', 'raSan3'], ['act', 'cua'], ['act', 'raBep'], ['act', 'cho'], ['idle'], ['expectCh', 7],
    // Chương 7: bến sông, đi thử khi thiếu đồ rồi đủ đồ, 3 kết thúc
    ['act', 'raGT'], ['act', 'raSan'], ['act', 'raVuon'], ['act', 'raBen'], ['shot', '13-bensong'],
    ['act', 'cau'], ['choose', 'tra'], ['idle'], ['act', 'xuong'],
    ['act', 'cau'], ['choose', 'tra'], ['endcard', '14-end-tra'], ['retry'],
    ['act', 'cau'], ['choose', 'o'], ['endcard', '15-end-o'], ['retry'],
    ['act', 'cau'], ['choose', 'bay'], ['endcard', '16-end-bay'],
  ];
  for (const s of steps) {
    const st = await p.evaluate(() => ({ room: game.state && game.state.room, ch: game.ch, inv: game.state && game.state.inv.join(',') }));
    console.log(JSON.stringify(s), '| ch' + st.ch, st.room, '|', st.inv);
    if (s[0] === 'start') await p.evaluate(() => { game.fast = true; game.start(false); });
    else if (s[0] === 'wait') await p.waitForFunction(() => { game.closeReader(); return game.scene === 'play' && !game.busy; }, null, { timeout: 15000, polling: 200 });
    else if (s[0] === 'idle') await idle();
    else if (s[0] === 'expectCh') { const c = await p.evaluate(() => game.ch); if (c !== s[1]) throw new Error(`expected chapter ${s[1]}, got ${c}`); }
    else if (s[0] === 'act') { await idle(); await ui.act(s[1]); }
    else if (s[0] === 'item') await ui.item(s[1]);
    else if (s[0] === 'lockWrong') await ui.wheels(await p.evaluate((c) => c.map((x) => game.wheelCfg.values.indexOf(x)), ['Tài', 'Bệnh', 'Quan', 'Bản']));
    else if (s[0] === 'lock') await ui.wheels(await p.evaluate((c) => c.map((x) => game.wheelCfg.values.indexOf(x)), ['Tài', 'Nghĩa', 'Quan', 'Bản']));
    else if (s[0] === 'wheels') { await p.waitForFunction(() => document.getElementById('lock').classList.contains('on'), null, { timeout: 5000 }); await ui.wheels(s[1]); }
    else if (s[0] === 'beam') { await p.waitForFunction(() => document.getElementById('beam').classList.contains('on'), null, { timeout: 5000 }); await ui.beam(s[1]); }
    else if (s[0] === 'choose') { await p.waitForFunction(() => document.getElementById('choice').classList.contains('on'), null, { timeout: 5000 }); await ui.choose(s[1]); }
    else if (s[0] === 'endcard') { await p.waitForFunction(() => document.getElementById('endCard').classList.contains('on'), null, { timeout: 30000 }); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${s[1]}.png` }); }
    else if (s[0] === 'close') await (touch ? p.tap('#lockX') : p.click('#lockX'));
    else if (s[0] === 'retry') await p.click('#endRetry');
    else if (s[0] === 'shot') { await idle(); await p.evaluate(() => { game.fast = false; }); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${s[1]}.png` }); await p.evaluate(() => { game.fast = true; }); }
    await p.waitForTimeout(60);
  }
  console.log('ALL 3 ENDINGS OK. endings =', await p.evaluate(() => localStorage.getItem('blb_endings')));
  console.log('wrong-use lines:', await p.evaluate(() => game.LOG.filter((l) => /chẳng có nghĩa/.test(l))));
  console.log('ERRORS:', errs.length ? errs : 'none');
  for (const [room, kind, name] of [['buong', 'mirror', '09-scare-mirror'], ['gac', 'carpenter', '10-scare-attic'], ['san', 'well', '17-scare-well'], ['vuon', 'mourners', '18-scare-mourners'], ['bensong', 'carpenter_ben', '19-scare-ben']]) {
    await p.evaluate(([r, k]) => game.peek(r, k), [room, kind]); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/${name}.png` });
  }
  await p.evaluate(() => { game.peek('bep', null); game.state.ch = 4; game.fast = false; if (!game.state.inv.includes('thuoc')) game.state.inv.push('thuoc'); });
  await p.waitForTimeout(300);
  await p.evaluate(() => { game.closeReader(); game.openReaderTest('thuoc'); }); await p.waitForTimeout(500);
  await p.screenshot({ path: out + '/20-ruler-back.png' });
  await b.close();
  if (errs.length) process.exit(2);
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
