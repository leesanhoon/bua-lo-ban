// Bùa Lỗ Ban — nội dung Chương 1: đồ vật, phòng, điểm tương tác, lời thoại.
// Toạ độ theo khung 1920x1080. Mỗi script là async (G) => {...}, G là API của engine (game.js).

const ME = 'Minh';

const ITEMS = {
  thu:      { name: 'Thư của bà', img: 'thu', desc: 'Lá thư bà viết trước khi mất. Cô Hai hàng xóm gửi ra Sài Gòn cho tôi.' },
  den:      { name: 'Đèn dầu (tắt)', img: 'den', desc: 'Cây đèn dầu cũ, bấc còn khô. Cần lửa.' },
  denSang:  { name: 'Đèn dầu', img: 'den', desc: 'Ngọn lửa nhỏ, cứ chực tắt.' },
  diem:     { name: 'Hộp diêm', img: 'diem', desc: 'Hộp diêm Thống Nhất, còn chừng chục que.' },
  chiaCua:  { name: 'Chìa khoá cửa', img: 'chia', desc: 'Chìa sắt to, rỉ sét. Bà để dưới chậu mai.' },
  so:       { name: 'Sổ của bà', img: 'so', desc: 'Cuốn sổ bìa vải, giấy vàng ố. Nét chữ của bà.' },
  thuoc:    { name: 'Thước Lỗ Ban', img: 'thuoc', desc: 'Cây thước gỗ của thợ mộc. Chia tám cung, chữ đỏ và chữ đen.' },
  chiaGac:  { name: 'Chìa khoá gác', img: 'chia', desc: 'Chìa đồng nhỏ, buộc sợi chỉ đỏ.' },
  anh:      { name: 'Tấm ảnh cũ', img: null, desc: 'Ảnh đen trắng: ông nội đứng cạnh một người đàn ông gầy. Mặt người đó bị cào nát.' },
  quanTai:  { name: 'Quan tài nhỏ', img: 'quantai', desc: 'Cỗ quan tài gỗ bằng bàn tay, quấn chỉ đỏ. Bên trong có gì đó lục cục.' },
};

const NOTEBOOK = [
  'Năm Bính Tuất, 1946, ông con dựng cái nhà này. Thợ cả là thầy Sáu ở làng mộc bên kia sông, tay nghề nhất vùng.',
  'Nhà xong, ông con nghi thầy Sáu ăn bớt gỗ lim. Ông không trả đủ tiền công, còn đuổi thầy đi giữa đêm mưa. Thầy đi, không nói một lời.',
  'Ba năm sau ông con mất, đúng năm ba mươi ba tuổi. Rồi tới cha con, cũng ba mươi ba. Người làng nói thầy Sáu đã yểm bùa Lỗ Ban.',
  'Bùa Lỗ Ban là bùa của thợ mộc. Thợ giấu vật yểm trong kèo cột, đo bằng thước Lỗ Ban cho đúng vào cung xấu. Bảy món, bảy chỗ.',
  'Bà tìm cả đời không ra. Bà chỉ biết món đầu tiên nằm trên gác, ở cung KIẾP trên cây cột cái giữa gác, đo từ chân cột lên.',
  'Cây thước của thầy còn treo trong bếp. Rương của bà khoá bằng bốn chữ tốt trên cây thước, đọc từ đầu thước. Minh, đừng ngủ lại một mình.',
];

// Tám cung thước Lỗ Ban, theo thứ tự từ đầu thước. good = chữ đỏ.
const CUNG = [
  { n: 'Tài', good: true }, { n: 'Bệnh', good: false }, { n: 'Ly', good: false }, { n: 'Nghĩa', good: true },
  { n: 'Quan', good: true }, { n: 'Kiếp', good: false }, { n: 'Hại', good: false }, { n: 'Bản', good: true },
];
const CHEST_CODE = ['Tài', 'Nghĩa', 'Quan', 'Bản'];

const INTRO = [
  'Quảng Nam. Đêm rằm tháng Bảy, năm 1998.',
  'Bà nội mất được bốn mươi chín ngày. Họ nhà tôi giờ chỉ còn mình tôi.',
  'Ông nội mất năm ba mươi ba tuổi. Cha tôi cũng vậy.',
  'Tháng sau, tôi tròn ba mươi ba.',
];

const ROOMS = {
  san: {
    name: 'Sân trước', bg: 'san', dark: 0.38, floor: 985, minX: 140, maxX: 1800, startX: 700,
    amb: 'outside',
    onEnter: async (G) => {
      if (G.flag('intro_san')) return;
      G.set('intro_san');
      await G.wait(600);
      await G.say([ME, 'Nhà vẫn y như hồi tôi còn nhỏ. Chỉ là tối hơn.'], [ME, 'Điện bị cắt từ ngày bà mất. Phải tìm cái đèn.']);
      G.sfx('dog'); await G.wait(1800); G.sfx('dogStop');
      await G.say([ME, 'Con chó nhà ai sủa… rồi im bặt.']);
    },
    spots: [
      { id: 'bantho', name: 'Bàn thờ Thiên', x: 130, y: 540, w: 140, h: 360, wx: 320,
        act: async (G) => {
          if (!G.flag('got_diem')) { G.set('got_diem'); G.give('diem');
            await G.say([ME, 'Bàn thờ Thiên. Nhang tàn từ lâu.'], [ME, 'Trong hộc có hộp diêm. Bà vẫn để chỗ cũ.']);
          } else await G.say([ME, 'Ba chân nhang. Có ai đó đã cắm thêm một cây… còn đang cháy.']);
        } },
      { id: 'den', name: 'Cây đèn dầu', x: 1310, y: 520, w: 90, h: 170, wx: 1350,
        cond: (G) => !G.flag('got_den'),
        act: async (G) => { G.set('got_den'); G.give('den');
          await G.say([ME, 'Cây đèn dầu treo ở hiên. Còn dầu.']); } },
      { id: 'gieng', name: 'Giếng', x: 1510, y: 720, w: 300, h: 220, wx: 1460,
        act: async (G) => {
          if (!G.flag('look_gieng')) { G.set('look_gieng');
            await G.say([ME, 'Giếng cũ. Hồi nhỏ bà cấm tôi lại gần.']); G.sfx('drip'); await G.wait(900);
            await G.say([ME, 'Dưới đáy có tiếng nước nhỏ giọt. Đều đều, như ai đó đang đếm.']);
          } else await G.say([ME, 'Tôi không muốn nhìn xuống đó lần nữa.']);
        } },
      { id: 'chaumai', name: 'Chậu mai', x: 410, y: 630, w: 140, h: 210, wx: 520,
        act: async (G) => {
          if (!G.flag('got_chia')) { G.set('got_chia'); G.give('chiaCua'); G.sfx('pickup');
            await G.say([ME, '“Chìa khoá cửa bà để dưới chậu mai.”'], [ME, 'Đây rồi.']);
          } else await G.say([ME, 'Cây mai chết khô. Không ai tưới từ ngày bà nằm xuống.']);
        } },
      { id: 'cua', name: 'Cửa nhà', x: 600, y: 500, w: 680, h: 240, wx: 950, door: true, arrow: 'up',
        act: async (G) => {
          if (G.flag('cua_mo')) {
            if (!G.has('denSang')) return G.say([ME, 'Trong nhà tối om. Tôi cần đèn đã.']);
            return G.go('giantho', 960);
          }
          if (G.has('chiaCua')) return G.useOn('chiaCua', 'cua');
          G.sfx('locked'); await G.say([ME, 'Cửa khoá. Bà nói chìa để đâu đó… trong thư.']);
        },
        use: { chiaCua: async (G) => { G.set('cua_mo'); G.drop('chiaCua'); G.sfx('unlock');
          await G.say([ME, 'Ổ khoá kêu một tiếng dài, như tiếng thở.']);
          if (!G.has('denSang')) await G.say([ME, 'Bên trong đen kịt. Phải thắp đèn trước khi vào.']);
        } } },
    ],
    draw: (G, ctx) => { if (!G.flag('got_den')) G.drawLamp(ctx, 1355, 520); },
  },

  giantho: {
    name: 'Gian thờ', bg: 'giantho', dark: 0.72, floor: 985, minX: 200, maxX: 1720, startX: 960, amb: 'inside',
    onEnter: async (G) => {
      if (!G.flag('intro_gt')) { G.set('intro_gt');
        await G.say([ME, 'Mùi nhang cũ, mùi gỗ mục.'], [ME, 'Bên trái là bếp, bên phải là buồng bà. Đường lên gác ở trong bếp.']);
      }
      if (G.flag('anh_lat') && G.flag('got_so') && !G.flag('anh_lat2')) { G.set('anh_lat2');
        G.sfx('creak'); await G.wait(700);
        await G.say([ME, 'Tấm ảnh ông nội…'], [ME, 'Lại úp xuống. Tôi chắc chắn đã dựng nó lên rồi.']);
      }
    },
    spots: [
      { id: 'banthoto', name: 'Bàn thờ tổ tiên', x: 790, y: 440, w: 330, h: 420, wx: 955,
        act: async (G) => {
          if (G.flag('ending')) return;
          if (!G.flag('anh_lat')) { G.set('anh_lat');
            await G.say([ME, 'Ảnh thờ ông, ảnh thờ cha. Và ảnh bà, còn mới.'], [ME, 'Ảnh ông bị úp mặt xuống bàn.']);
            G.sfx('wood'); await G.say([ME, 'Tôi dựng lại. Ông nhìn tôi, mắt mở to hơn tôi nhớ.']);
          } else if (G.flag('anh_lat2') && !G.flag('anh_dung2')) { G.set('anh_dung2'); G.sfx('wood');
            await G.say([ME, 'Tôi dựng lại lần nữa. Lần này tôi không nhìn vào mắt ông.']);
          } else await G.say([ME, 'Khói nhang đứng thẳng, không lay. Trong nhà không có gió.']);
        } },
      { id: 'tran', name: 'Lỗ trên trần', x: 1000, y: 110, w: 170, h: 90, wx: 1085,
        act: async (G) => {
          if (!G.flag('look_tran')) { G.set('look_tran');
            await G.say([ME, 'Một lỗ vuông trên trần, tối om. Hồi nhỏ bà nói đó là chỗ thông hơi.'], [ME, 'Tôi có cảm giác có gì đó đang nhìn xuống từ trong đó.']);
          } else await G.say([ME, 'Tôi không nhìn lên đó nữa.']);
        } },
      { id: 'raBep', name: 'Ra bếp', x: 120, y: 400, w: 260, h: 500, wx: 250, door: true, act: (G) => G.go('bep', 1650) },
      { id: 'raBuong', name: 'Vào buồng bà', x: 1600, y: 400, w: 170, h: 460, wx: 1690, door: true, act: (G) => G.go('buong', 260) },
      { id: 'raSan', name: 'Ra sân', x: 860, y: 990, w: 200, h: 80, wx: 960, door: true, arrow: 'down', act: (G) => G.go('san', 950) },
    ],
  },

  bep: {
    name: 'Bếp', bg: 'bep', dark: 0.75, floor: 955, minX: 170, maxX: 1700, startX: 1650, amb: 'inside',
    onEnter: async (G) => {
      if (!G.flag('intro_bep')) { G.set('intro_bep');
        await G.say([ME, 'Bếp lạnh tanh. Tro trong bếp vẫn còn hình ba ông táo.']);
        await G.wait(800); G.sfx('knock3');
        await G.say([ME, '…'], [ME, 'Có tiếng gõ. Ba tiếng. Từ cái lu gạo.']);
      }
    },
    spots: [
      { id: 'lu', name: 'Lu gạo', x: 840, y: 650, w: 190, h: 210, wx: 900,
        act: async (G) => {
          if (!G.flag('got_so')) { G.set('got_so'); G.sfx('lid'); await G.wait(500);
            await G.say([ME, 'Tôi mở nắp lu. Không có gì ngoài gạo mốc.'], [ME, 'Tay tôi chạm phải cái gì đó cứng, vùi dưới đáy.']);
            G.give('so'); await G.say([ME, 'Cuốn sổ của bà. Bà giấu nó ở đây.'], ['', 'Bấm vào cuốn sổ trong túi đồ để đọc.']);
          } else await G.say([ME, 'Gạo mốc. Tiếng gõ không lặp lại. Tôi mong nó đừng lặp lại.']);
        } },
      { id: 'thuoc', name: 'Cây thước trên vách', x: 1270, y: 280, w: 330, h: 80, wx: 1430,
        cond: (G) => !G.flag('got_thuoc'),
        act: async (G) => {
          if (!G.flag('got_so')) return G.say([ME, 'Một cây thước gỗ treo trên vách khói. Chữ đỏ, chữ đen.'], [ME, 'Tôi thấy không muốn đụng vào nó.']);
          G.set('got_thuoc'); G.give('thuoc'); G.sfx('pickup');
          await G.say([ME, 'Thước của thầy Sáu. Gỗ lạnh như đá.'], ['', 'Bấm vào cây thước trong túi đồ để xem kỹ.']);
        } },
      { id: 'thang', name: 'Thang lên gác', x: 1010, y: 250, w: 240, h: 620, wx: 1140,
        act: async (G) => {
          if (G.flag('gac_mo')) return G.go('gac', 300);
          if (G.has('chiaGac')) return G.useOn('chiaGac', 'thang');
          G.sfx('locked');
          if (!G.flag('look_thang')) { G.set('look_thang'); return G.say([ME, 'Thang tre lên gác. Trên đầu thang là cái nắp gỗ, khoá bằng ổ khoá đồng.'], [ME, '“Đọc sổ trước khi lên gác.” Bà dặn vậy.']); }
          await G.say([ME, 'Nắp gác vẫn khoá. Chìa chắc bà cất đâu đó.']);
        },
        use: { chiaGac: async (G) => {
          G.set('gac_mo'); G.drop('chiaGac'); G.sfx('unlock'); await G.wait(500); G.sfx('dust');
          await G.say([ME, 'Tôi leo lên, tra chìa. Nắp bật ra. Bụi rơi xuống như tro.']);
        } } },
      { id: 'cho', name: 'Bếp củi', x: 430, y: 710, w: 260, h: 200, wx: 720,
        act: async (G) => {
          if (G.has('quanTai')) return G.useOn('quanTai', 'cho');
          await G.say([ME, 'Ba ông đầu rau. Tro lạnh.']);
        },
        use: { quanTai: async (G) => G.ending() } },
      { id: 'raGT', name: 'Về gian thờ', x: 1610, y: 350, w: 240, h: 520, wx: 1690, door: true, act: (G) => G.go('giantho', 260) },
    ],
    draw: (G, ctx) => { if (!G.flag('got_thuoc')) G.drawRuler(ctx, 1275, 300, 320); },
  },

  buong: {
    name: 'Buồng bà', bg: 'buong', dark: 0.72, floor: 975, minX: 200, maxX: 1760, startX: 300, amb: 'inside',
    onEnter: async (G) => {
      if (!G.flag('intro_buong')) { G.set('intro_buong');
        await G.say([ME, 'Buồng bà. Mùi dầu gió và trầu cau.'], [ME, 'Mùng vẫn buông, như bà chỉ vừa ngủ dậy.']);
      }
    },
    spots: [
      { id: 'giuong', name: 'Giường bà', x: 800, y: 300, w: 560, h: 420, wx: 1000,
        act: async (G) => {
          if (!G.flag('look_giuong')) { G.set('look_giuong');
            await G.say([ME, 'Trên gối còn vết lõm. Tôi đặt tay lên. Nó ấm.']);
          } else await G.say([ME, 'Tôi không đụng vào cái gối nữa.']);
        } },
      { id: 'guong', name: 'Gương', x: 600, y: 460, w: 130, h: 180, wx: 700,
        act: async (G) => {
          if (!G.flag('look_guong')) { G.set('look_guong');
            await G.say([ME, 'Gương cũ, tráng bạc đã bong.']); await G.scare('mirror');
            await G.say([ME, 'Phía sau tôi, trong gương…'], [ME, 'Tôi quay lại. Không có ai.'], [ME, 'Chắc tại cái mùng.']);
          } else await G.say([ME, 'Trong gương chỉ có tôi. Tôi nhìn lâu hơn mức cần thiết.']);
        } },
      { id: 'ruong', name: 'Rương gỗ', x: 1190, y: 730, w: 330, h: 210, wx: 1120,
        act: async (G) => {
          if (G.flag('ruong_mo')) return G.say([ME, 'Rương trống. Chỉ còn mùi long não.']);
          await G.say([ME, 'Rương của bà. Ổ khoá có bốn vòng chữ xoay.']);
          G.openLock();
        } },
      { id: 'hopTrau', name: 'Hộp trầu', x: 360, y: 700, w: 240, h: 120, wx: 480,
        act: async (G) => G.say([ME, 'Hộp trầu của bà. Miếng trầu còn tươi, như mới têm sáng nay.']) },
      { id: 'raGT2', name: 'Về gian thờ', x: 70, y: 300, w: 260, h: 560, wx: 220, door: true, act: (G) => G.go('giantho', 1660) },
    ],
    onChest: async (G) => {
      G.set('ruong_mo'); G.sfx('unlock'); await G.wait(500);
      G.give('chiaGac'); G.give('anh');
      await G.say([ME, 'Rương mở. Một chìa khoá đồng buộc chỉ đỏ. Và một tấm ảnh.'],
        [ME, 'Ông nội, trẻ măng, đứng trước cái nhà này khi vừa dựng xong. Bên cạnh là một người gầy cầm cây thước.'],
        [ME, 'Mặt người đó bị cào nát bằng móng tay.']);
      await G.wait(600); G.sfx('steps');
      await G.say([ME, 'Trên trần… có tiếng bước chân.'], [ME, 'Đi từ đầu nhà tới cuối nhà. Rồi dừng lại, ngay trên đầu tôi.']);
    },
  },

  gac: {
    name: 'Gác', bg: 'gac', dark: 0.8, floor: 905, minX: 260, maxX: 1760, startX: 320, amb: 'attic',
    onEnter: async (G) => {
      if (!G.flag('intro_gac')) { G.set('intro_gac');
        await G.say([ME, 'Gác thấp, phải khom lưng. Ánh trăng lọt qua kẽ ngói.']);
        await G.scare('carpenter');
        await G.say([ME, 'Cuối gác có ai đó đứng.'], [ME, 'Ngọn đèn chớp một cái. Không còn ai nữa.'], [ME, 'Cây cột cái giữa gác có những vết khắc lạ.']);
      }
    },
    spots: [
      { id: 'xa', name: 'Cột cái', x: 1330, y: 280, w: 120, h: 600, wx: 1250,
        act: async (G) => {
          if (G.flag('got_qt')) return G.say([ME, 'Cái hốc trên cột giờ trống không. Gỗ quanh đó đen như bị cháy.']);
          if (G.has('thuoc')) return G.useOn('thuoc', 'xa');
          await G.say([ME, 'Tám vết khắc dọc thân cột, cách đều nhau. Như vạch trên một cây thước.'], [ME, 'Phải có cây thước để đo.']);
        },
        use: { thuoc: async (G) => { await G.say([ME, 'Tôi dựng cây thước sát thân cột, từ chân cột lên.'], [ME, 'Món đồ nằm ở cung Kiếp. Cung Kiếp là vạch thứ mấy?']); G.openBeam(); } } },
      { id: 'thung', name: 'Thúng mủng cũ', x: 340, y: 640, w: 560, h: 220, wx: 640,
        act: async (G) => G.say([ME, 'Thúng mủng, nong nia. Một con búp bê gỗ thô, mặt không có mắt.'], [ME, 'Tôi để nó lại chỗ cũ.']) },
      { id: 'xuong', name: 'Xuống bếp', x: 90, y: 760, w: 320, h: 190, wx: 300, door: true, arrow: 'down', act: (G) => G.go('bep', 1140) },
    ],
    onBeam: async (G) => {
      G.set('got_qt'); G.sfx('wood'); await G.wait(400);
      await G.say([ME, 'Vạch thứ sáu. Tôi ấn mạnh, miếng gỗ lõm vào.'], [ME, 'Bên trong hốc có một cỗ quan tài nhỏ bằng bàn tay, quấn chỉ đỏ.']);
      G.give('quanTai'); G.sfx('whisper');
      await G.say([ME, 'Có tiếng ai thở dài sau lưng tôi. Rất gần.'], [ME, 'Bà từng nói: đồ yểm phải đốt bằng lửa bếp nhà mình.']);
    },
    onBeamWrong: async (G) => { G.sfx('whisper'); G.flicker(); await G.say([ME, 'Không phải chỗ này. Ngọn đèn lả đi như có ai thổi.']); },
  },
};

const ENDING = [
  'Tôi bỏ cỗ quan tài vào bếp, quẹt diêm.',
  'Chỉ đỏ cháy trước, xèo xèo như mỡ. Rồi gỗ nổ lách tách.',
  'Trong tiếng lửa, tôi nghe một giọng đàn ông, rất khẽ, đếm:',
  '“Một.”',
  'Tất cả cửa trong nhà đóng sập cùng lúc.',
  'Tôi chạy ra gian thờ. Trên bàn thờ, cạnh ảnh ông, ảnh cha, ảnh bà…',
  '…có thêm một tấm ảnh nữa. Ảnh của tôi.',
];

if (typeof module !== 'undefined') module.exports = { ITEMS, ROOMS, NOTEBOOK, CUNG, CHEST_CODE, INTRO, ENDING };
