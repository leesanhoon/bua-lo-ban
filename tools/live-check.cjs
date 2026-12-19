// Kiểm link thật: node tools/live-check.cjs <url> <outdir>
const { chromium } = require(process.env.PW || 'playwright-core');
const url = process.argv[2] || 'https://bualoban.tanninh.id.vn/';
const out = process.argv[3] || 'evidence';
const exe = require('child_process').execSync('ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-*/chrome-headless-shell | tail -1').toString().trim();
(async () => {
  const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(url + '?r=' + Date.now()); await p.waitForTimeout(2500);
  await p.click('#bNew'); await p.waitForTimeout(1200); await p.keyboard.press('Enter');
  await p.waitForFunction(() => document.getElementById('reader').classList.contains('on'), null, { timeout: 30000 });
  await p.screenshot({ path: out + '/live-letter.png' });
  await p.click('#rClose'); await p.waitForTimeout(600);
  for (let i = 0; i < 10; i++) { await p.mouse.click(960, 300); await p.waitForTimeout(500); }
  await p.keyboard.down('Space'); await p.waitForTimeout(500); await p.screenshot({ path: out + '/live-hotspots.png' }); await p.keyboard.up('Space');
  console.log(await p.evaluate(() => JSON.stringify({ scene: game.scene, room: game.state.room, imgs: [...document.images].length })), 'errs', errs);
  await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
