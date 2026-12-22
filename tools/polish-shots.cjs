// Chụp ảnh kiểm tra bản làm đẹp: dáng đi, ô hội thoại có chân dung, màn chữ kết thúc có tranh.
// node tools/polish-shots.cjs <url> <outdir>
const { chromium } = require(process.env.PW || 'playwright-core');
const fs = require('fs');
const url = process.argv[2] || 'http://127.0.0.1:8109/';
const out = process.argv[3] || 'evidence/polish';
fs.mkdirSync(out, { recursive: true });
const exe = require('child_process').execSync('ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-*/chrome-headless-shell | tail -1').toString().trim();
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  // lưu sẵn một ván ở bếp, đã có đèn
  await p.goto(url);
  await p.evaluate(() => localStorage.setItem('blb_save_v1', JSON.stringify({ room: 'bep', x: 900, room_x: 900, ch: 1, flags: { got_den: 1, den_sang: 1 }, inv: ['thu', 'diem', 'denSang', 'thuoc'], t0: Date.now(), played: 0 })));
  await p.reload(); await p.waitForTimeout(1500);
  await p.click('#bCont'); await p.waitForTimeout(2500);
  // đang đi: bấm phím D giữ một lúc rồi chụp giữa bước
  await p.keyboard.down('KeyA'); await p.waitForTimeout(500); await p.screenshot({ path: out + '/20-walk.png' });
  await p.waitForTimeout(170); await p.screenshot({ path: out + '/21-walk2.png' }); await p.keyboard.up('KeyA');
  await p.waitForTimeout(600);
  for (const [n, w] of [['a', Math.PI / 2], ['b', -Math.PI / 2], ['c', 0.6]]) { await p.evaluate((w) => game.pose(w), w); await p.waitForTimeout(120); await p.screenshot({ path: out + `/25-pose-${n}.png` }); }
  await p.evaluate(() => { game.player.freeze = false; game.player.tx = game.player.x; }); await p.waitForTimeout(400);
  await p.screenshot({ path: out + '/22-bep-light.png' });
  // hội thoại có chân dung
  await p.evaluate(() => { document.getElementById('dlg').classList.add('on', 'por'); document.getElementById('dlgWho').textContent = 'Minh'; document.getElementById('dlgText').textContent = 'Lu gạo đầy, nhưng nắp bị buộc chặt bằng chỉ đỏ. Ai buộc, và buộc để giữ cái gì ở trong?'; });
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/23-dialog.png' });
  await p.evaluate(() => document.getElementById('dlg').classList.remove('on'));
  // màn chữ kết thúc với tranh
  for (const k of ['tra', 'bay', 'o']) {
    await p.evaluate((k) => { const c = document.getElementById('cine'); c.className = 'on endimg end-' + k; c.innerHTML = '<p class="in">Tôi cắm ba nén nhang ở đầu cầu, đặt túi tiền và bộ đồ nghề lên ván.</p>'; }, k);
    await p.waitForTimeout(900); await p.screenshot({ path: out + `/24-cine-${k}.png` });
  }
  console.log('ERRORS:', errs.length ? errs.join('\n') : 'none');
  await b.close();
})();
