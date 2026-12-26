// Thao tác như người chơi: chuột/chạm thật vào đúng phần tử trên màn hình, KHÔNG gán thẳng đáp án.
// Bot gọi tắt hàm bên trong sẽ không thấy nút chết, nút bị che, mũi tên ngược.
module.exports = (p, touch) => {
  const settle = async () => { await p.waitForTimeout(40); await p.waitForFunction(() => !game.busy && !game.player.cb, null, { timeout: 30000, polling: 20 }); };
  const tapSel = (s) => (touch ? p.tap(s, { timeout: 5000 }) : p.click(s, { timeout: 5000 })); // Playwright tự báo lỗi nếu bị che
  const num = async (i) => p.evaluate((i) => game.wheelCfg.values.indexOf(document.querySelectorAll('#wheels .val')[i].textContent), i);
  return {
    async act(id) {
      const r = await p.evaluate((id) => {
        const s = game.spotList().find((q) => q.id === id); if (!s) return { err: 'không có điểm ' + id + ' ở ' + game.state.room };
        game.player.x = game.player.tx = s.wx;
        const cv = document.getElementById('cv'), b = cv.getBoundingClientRect(), ok = []; let all = 0;
        for (let i = 1; i < 10; i++) for (let j = 1; j < 10; j++) {
          const wx = s.x + s.w * i / 10, wy = s.y + s.h * j / 10, x = b.left + wx / game.W * b.width, y = b.top + wy / game.H * b.height;
          all++; const h = game.hit({ x: wx, y: wy });
          if (h && h.id === id && document.elementFromPoint(x, y) === cv) ok.push({ x, y, d: Math.hypot(i - 5, j - 5) });
        }
        ok.sort((a, b) => a.d - b.d); return { pt: ok[0], share: ok.length / all };
      }, id);
      if (r.err) throw new Error(r.err);
      if (!r.pt || r.share < 0.3) throw new Error(`điểm bấm "${id}" bị che: chỉ bấm được ${Math.round(r.share * 100)}%`);
      if (touch) await p.touchscreen.tap(r.pt.x, r.pt.y); else await p.mouse.click(r.pt.x, r.pt.y);
      await settle();
    },
    async item(id) { await tapSel(`#inv [data-id="${id}"]`); await settle(); await p.evaluate(() => game.closeReader()); },
    // chỉnh từng vòng bằng cách bấm; lần lượt dùng ô số, mũi tên lên, mũi tên xuống
    async wheels(code) {
      const n = await p.evaluate(() => game.wheelCfg.values.length);
      for (let i = 0; i < code.length; i++) for (let k = 0; (await num(i)) !== code[i]; k++) {
        if (k > n + 2) throw new Error(`vòng ${i + 1} bấm mãi không tới số cần`);
        const was = await num(i), left = (was - code[i] + n) % n, c = left <= n / 2 ? 'dn' : k % 2 ? 'up' : 'val';
        await tapSel(`#wheels .wheel:nth-child(${i + 1}) .${c}`);
        const want = (was + (c === 'dn' ? n - 1 : 1)) % n, now = await num(i);
        if (now !== want) throw new Error(`vòng ${i + 1} bấm .${c}: cần ${want}, được ${now}`);
      }
      await tapSel('#lockOk'); await settle();
    },
    async beam(n) { await tapSel(`#notches .notch:nth-child(${n})`); await settle(); },
    async choose(k) { await tapSel(`#choice [data-end="${k}"]`); await p.waitForTimeout(40); },
  };
};
