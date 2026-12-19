# Bùa Lỗ Ban

Game kinh dị giải đố 2D (point & click), tiếng Việt. Đêm rằm tháng Bảy năm 1998, Minh về ngôi nhà rường của bà nội ở quê
để tìm và hoá giải bảy lá bùa Lỗ Ban mà người thợ cả đã yểm trong nhà. Truyện hư cấu.

Chơi: https://bualoban.tanninh.id.vn · Hiện có: Chương 1 (~15–20 phút).

## Cấu trúc
- `game/` — bản web tĩnh (canvas 1920x1080, không cần build): `data.js` (cốt truyện, phòng, câu đố), `game.js` (engine), `audio.js` (âm thanh WebAudio).
- `design/game-brief.md` — tóm tắt thiết kế.
- `tools/draw-art.sh` — vẽ tranh bằng AI (Gemini); `tools/prep_bg.py` cắt ảnh nền về 1920x1080; `tools/playtest.cjs` bot chơi hết chương 1.

## Đồ hoạ
Tranh nền, bìa, ma, nhân vật: vẽ bằng AI (Gemini) — cần khai báo "AI-generated content" khi lên Steam.
Font Be Vietnam Pro (SIL OFL). Âm thanh tự tạo bằng WebAudio.
