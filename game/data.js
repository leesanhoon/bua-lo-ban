// Bùa Lỗ Ban — toàn bộ nội dung: 7 chương, 8 khu, 3 kết thúc. Truyện, người, làng đều hư cấu.
// Toạ độ theo khung 1920x1080. Mỗi script là async (G) => {...}, G là API của engine (game.js).

const ME = 'Minh';
const VOICE = 'Giọng đàn ông';

const ITEMS = {
  thu:      { name: 'Thư của bà', img: null, desc: 'Lá thư bà viết trước khi mất.' },
  den:      { name: 'Đèn dầu (tắt)', img: 'den', desc: 'Cây đèn dầu cũ, bấc còn khô. Cần lửa.' },
  denSang:  { name: 'Đèn dầu', img: 'den', desc: 'Ngọn lửa nhỏ, cứ chực tắt.' },
  diem:     { name: 'Hộp diêm', img: 'diem', desc: 'Hộp diêm Thống Nhất, còn chừng chục que.' },
  chiaCua:  { name: 'Chìa khoá cửa', img: 'chia', desc: 'Chìa sắt to, rỉ sét.' },
  so:       { name: 'Sổ của bà', img: 'so', desc: 'Cuốn sổ bìa vải, nét chữ của bà.' },
  thuoc:    { name: 'Thước Lỗ Ban', img: 'thuoc', desc: 'Cây thước gỗ của thầy Sáu. Chia tám cung.' },
  chiaGac:  { name: 'Chìa khoá gác', img: 'chia', desc: 'Chìa đồng nhỏ, buộc sợi chỉ đỏ.' },
  anh:      { name: 'Tấm ảnh cũ', img: null, desc: 'Ông nội và một người gầy cầm thước.' },
  quanTai:  { name: 'Quan tài nhỏ', img: 'quantai', desc: 'Cỗ quan tài gỗ bằng bàn tay, quấn chỉ đỏ.' },
  kim:      { name: 'Cái kìm', img: 'kim', desc: 'Kìm sắt của ông, rỉ ở khớp.' },
  cuoc:     { name: 'Cái cuốc', img: 'cuoc', desc: 'Lưỡi cuốc mòn vẹt, cán tre bóng tay.' },
  dinh:     { name: 'Đinh ngược', img: 'dinh', desc: 'Cây đinh sắt cong, quấn chỉ đỏ. Lạnh buốt.' },
  dao:      { name: 'Dao phay', img: 'dao', desc: 'Dao phay của bà. Lưỡi còn bén.' },
  toc:      { name: 'Lọn tóc', img: 'toc', desc: 'Lọn tóc dài của đàn bà, buộc bằng mảnh khăn tang thêu chữ “Hạnh”.' },
  bat:      { name: 'Bát úp', img: 'bat', desc: 'Cái bát sứ mẻ, bị chôn úp dưới tro bếp.' },
  gao:      { name: 'Nắm gạo', img: null, desc: 'Một nắm gạo trong lu. Mốc ngoài, trong còn trắng.' },
  batGao:   { name: 'Bát gạo', img: 'bat', desc: 'Bát đã lật ngửa, đầy gạo.' },
  socai:    { name: 'Sổ cái của ông', img: 'socai', desc: 'Sổ ghi tiền nong của ông nội, bìa da nứt.' },
  tien:     { name: 'Tiền công', img: 'tien', desc: 'Túi vải: bốn mươi đồng bạc cũ bà dành dụm. Ghi: “Tiền công thầy Sáu”.' },
  hinhNhan: { name: 'Hình nhân gỗ', img: 'hinhnhan', desc: 'Hình người gỗ thô. Khắc ba mươi ba vạch dọc thân.' },
  doNghe:   { name: 'Đồ nghề thầy Sáu', img: null, desc: 'Cái bào, cái đục, quấn trong vải dầu. Ông nội giữ lại, không trả.' },
  coc:      { name: 'Cọc tre', img: 'coc', desc: 'Cọc tre vót nhọn, quấn giấy bùa vàng.' },
  nhang:    { name: 'Ba nén nhang', img: 'nhang', desc: 'Ba nén nhang lấy ở bàn thờ Thiên.' },
  denGiay:  { name: 'Đèn hoa đăng', img: null, desc: 'Chiếc đèn giấy hình hoa sen, người làng thả rằm còn dư.' },
};

const NOTEBOOK = [
  'Năm Bính Tuất, 1946, ông con dựng cái nhà này. Thợ cả là thầy Sáu ở làng mộc bên kia sông, tay nghề nhất vùng.',
  'Nhà xong, ông con nghi thầy Sáu ăn bớt gỗ lim. Ông không trả đủ tiền công, còn đuổi thầy đi giữa đêm mưa. Thầy đi, không nói một lời.',
  'Ba năm sau ông con mất, đúng năm ba mươi ba tuổi. Rồi tới cha con, cũng ba mươi ba. Người làng nói thầy Sáu đã yểm bùa Lỗ Ban.',
  'Bùa Lỗ Ban là bùa của thợ mộc. Thợ giấu vật yểm trong nhà, đo bằng thước Lỗ Ban cho đúng vào cung xấu. Bảy món, bảy chỗ.',
  'Bà tìm cả đời không ra. Bà chỉ biết món đầu tiên nằm trên gác, ở cung KIẾP trên cây cột cái giữa gác, đo từ chân cột lên.',
  'Cây thước của thầy còn treo trong bếp. Rương của bà khoá bằng bốn chữ tốt trên cây thước, đọc từ đầu thước. Minh, đừng ngủ lại một mình.',
  'Đồ yểm, gặp thì huỷ cho đúng phép: gỗ, tre thì đốt bằng lửa bếp nhà mình. Sắt thì thả xuống giếng. Tóc thì hoá bằng lửa đèn trên bàn thờ. Bát úp thì lật ngửa, đổ gạo cho đầy, dâng lên tổ tiên.',
];

// Mặt sau cây thước: bảy câu thầy Sáu khắc. Hiện ra sau chương 1.
const RIDDLES = [
  'Một — chỗ cao nhất, nơi mày nằm nghe mưa.',
  'Hai — chỗ ai ra vào cũng phải bước qua.',
  'Ba — chỗ người già gối đầu.',
  'Bốn — chỗ nhà mày nấu cái ăn.',
  'Năm — chỗ mày cất đồ nghề của tao. Cung Hại, đếm từ đuôi thước.',
  'Sáu — chỗ con trai mày nằm.',
  'Bảy — chỗ tao nằm.',
];

const LEDGER = [
  'Tháng Chạp năm Bính Tuất. Thợ cả Sáu: công bốn mươi đồng bạc. Đã trả: không.',
  'Thằng Sáu đòi công ba lần. Lần thứ ba nó đứng trước sân không chịu về.',
  'Đã báo lính đồn Bến Đá: thằng Sáu chứa người trong xóm mộc. Hết nợ.',
  '(Nét chữ khác, của bà:) Lính đốt xóm mộc đêm hai mươi ba. Vợ thầy là chị Hạnh với thằng con ba tuổi chết trong nhà. Thầy Sáu không có ở nhà.',
  '(Chữ của bà:) Đêm sau trời mưa, có người đi khắp nhà mình tới sáng. Sáng ra thấy dấu chân bùn ra tới bến sông. Không ai thấy thầy nữa.',
  '(Chữ của bà:) Bà để dành từng đồng, đủ bốn mươi đồng, cất dưới đáy rương. Bà không biết trả cho ai.',
];

const TOMBS = {
  khai: 'NGUYỄN VĂN KHẢI · 1916 – 1949 · Hưởng dương 33 tuổi',
  tam:  'NGUYỄN VĂN TÂM · 1941 – 1974 · Hưởng dương 33 tuổi',
  lanh: 'TRẦN THỊ LÀNH · 1920 – 1998 · Hưởng thọ 78 tuổi',
};

// Tám cung thước Lỗ Ban, theo thứ tự từ đầu thước. good = chữ đỏ.
const CUNG = [
  { n: 'Tài', good: true }, { n: 'Bệnh', good: false }, { n: 'Ly', good: false }, { n: 'Nghĩa', good: true },
  { n: 'Quan', good: true }, { n: 'Kiếp', good: false }, { n: 'Hại', good: false }, { n: 'Bản', good: true },
];
const CHEST_CODE = ['Tài', 'Nghĩa', 'Quan', 'Bản'];
const SHED_CODE = [1, 9, 4, 6];

const CHAPTERS = {
  1: { name: 'Món đầu tiên', goal: 'Vào nhà, tìm sổ của bà và món đồ yểm trên gác.' },
  2: { name: 'Đinh ngược', goal: 'Mặt sau cây thước: “chỗ ai ra vào cũng phải bước qua.”',
    start: async (G) => {
      await G.say([ME, 'Ảnh của tôi. Trên bàn thờ. Khung gỗ cũ như đã đặt ở đó nhiều năm.'], [ME, 'Cây thước trong túi tôi nóng lên.'],
        [ME, 'Mặt sau cây thước có chữ khắc. Lúc nãy không có. Dòng đầu tiên đã bị gạch một vết cháy.'], ['', 'Bấm vào cây thước trong túi đồ, rồi bấm “Mặt sau”.']);
    } },
  3: { name: 'Gối của bà', goal: '“Chỗ người già gối đầu.”',
    start: async (G) => { await G.say([ME, 'Dòng thứ hai trên thước đã cháy đen.'], [ME, '“Chỗ người già gối đầu.” Bà ngủ trong buồng suốt năm mươi năm.']); } },
  4: { name: 'Bát úp', goal: '“Chỗ nhà mày nấu cái ăn.”',
    start: async (G) => { await G.say([ME, '“Chỗ nhà mày nấu cái ăn.” Cái bếp.'], [ME, 'Từ trong bếp vọng ra tiếng muỗng gõ vào bát. Lách cách. Rồi im.']); } },
  5: { name: 'Đồ nghề', goal: '“Chỗ mày cất đồ nghề của tao. Cung Hại, đếm từ đuôi thước.” Và tìm dưới đáy rương của bà.',
    start: async (G) => { await G.say([ME, '“Chỗ mày cất đồ nghề của tao.” Ông nội cất đồ trong nhà kho.']); } },
  6: { name: 'Cọc tre', goal: '“Chỗ con trai mày nằm.” Ra vườn sau, lối bên trái sân trước.',
    start: async (G) => { G.sfx('bell'); await G.say([ME, 'Ngoài vườn sau có tiếng kèn đám ma. Rất xa. Rồi rất gần.'], [ME, 'Lối ra vườn ở bên trái sân trước.']); } },
  7: { name: 'Bến sông', goal: '“Chỗ tao nằm.” Theo dấu chân qua vườn sau, ra bến sông. Muốn trả được nợ thì mang theo những gì còn nợ.',
    start: async (G) => { await G.say([ME, 'Dòng cuối cùng: “Chỗ tao nằm.”'], [ME, 'Bà viết: dấu chân bùn ra tới bến sông. Không ai thấy thầy nữa.'], [ME, 'Tôi cần mang theo những gì nhà tôi còn nợ ông ta.']); } },
};

const INTRO = [
  'Quảng Nam. Đêm rằm tháng Bảy, năm 1998.',
  'Bà nội mất được bốn mươi chín ngày. Họ nhà tôi giờ chỉ còn mình tôi.',
  'Ông nội mất năm ba mươi ba tuổi. Cha tôi cũng vậy.',
  'Tháng sau, tôi tròn ba mươi ba.',
];

const ENDING_CH1 = [
  'Tôi bỏ cỗ quan tài vào bếp, quẹt diêm.',
  'Chỉ đỏ cháy trước, xèo xèo như mỡ. Rồi gỗ nổ lách tách.',
  'Trong tiếng lửa, tôi nghe một giọng đàn ông, rất khẽ, đếm:',
  '“Một.”',
  'Tất cả cửa trong nhà đóng sập cùng lúc.',
  'Tôi chạy ra gian thờ. Trên bàn thờ, cạnh ảnh ông, ảnh cha, ảnh bà…',
  '…có thêm một tấm ảnh nữa. Ảnh của tôi.',
];

const ENDINGS = {
  bay: { title: 'Bảy', tag: 'Kết thúc 1/3 · Nợ máu', lines: [
    'Tôi bẻ cây thước làm đôi, ném xuống sông.',
    '“Hết rồi. Không còn gì để mà đếm.”',
    'Mặt nước đứng yên. Rồi từ dưới đáy, giọng ông ta vọng lên, bình thản:',
    '“Bảy.”',
    'Tôi quay lưng đi về. Trong rừng tre, đoàn người quấn khăn tang đã đứng chờ.',
    'Lần này tôi nhìn rõ mặt họ. Ông nội. Cha tôi.',
    'Và người đi cuối hàng, mặc áo sơ mi bạc màu, tay cầm cây đèn dầu.',
  ], text: 'Minh huỷ cây thước của thầy Sáu. Nợ máu không trả thì vẫn còn đó.' },
  o: { title: 'Ở lại', tag: 'Kết thúc 2/3 · Giữ nhà', lines: [
    'Tôi quỳ xuống ván cầu. “Con ở lại. Con hương khói cho thầy suốt đời.”',
    'Bóng người cuối cầu đứng rất lâu. Rồi tan vào sương.',
    'Tôi không chết năm ba mươi ba tuổi.',
    'Tôi cũng không bao giờ ra khỏi làng được nữa. Cứ tới bến đò là sốt li bì.',
    'Mỗi đêm rằm tháng Bảy, tôi thắp nhang ngoài bến, và nghe tiếng ai đếm rất khẽ trong nhà.',
    '“Sáu.”',
  ], text: 'Minh sống, nhưng bị giữ lại với ngôi nhà. Món nợ chưa trả, chỉ được hoãn.' },
  tra: { title: 'Trả nợ', tag: 'Kết thúc 3/3 · Kết thật', lines: [
    'Tôi cắm ba nén nhang ở đầu cầu, đặt túi tiền và bộ đồ nghề lên ván.',
    '“Ông con nợ thầy bốn mươi đồng công. Nợ chị Hạnh với em nhỏ hai mạng người. Cái sau con không trả được.”',
    '“Con chỉ xin thắp cho hai mẹ con một ngọn đèn.”',
    'Tôi thả đèn hoa đăng xuống nước. Ngọn lửa trôi ra giữa sông, không tắt.',
    'Bóng người cuối cầu cúi xuống nhặt cây thước. Lần đầu tiên tôi thấy mặt ông ta: một người thợ già, mệt mỏi.',
    '“Đủ rồi.”',
    'Trời rạng đông. Khi tôi về tới nhà, tấm ảnh của tôi trên bàn thờ đã không còn.',
    'Tháng sau, tôi tròn ba mươi ba. Rồi ba mươi tư.',
  ], text: 'Món nợ của nhà Minh được nhận và được trả. Lời nguyền chấm dứt.' },
};

// ---------- helpers cho kịch bản ----------
const ch = (G) => G.ch();
async function countVoice(G, n) {
  G.sfx('count'); await G.wait(500);
  await G.say([VOICE, '“' + n + '.”']);
}

const ROOMS = {
  san: {
    name: 'Sân trước', bg: 'san', dark: 0.38, floor: 985, minX: 140, maxX: 1800, startX: 700, amb: 'outside', step: 'dirt',
    onEnter: async (G) => {
      if (G.flag('intro_san')) return;
      G.set('intro_san');
      await G.wait(600);
      await G.say([ME, 'Nhà vẫn y như hồi tôi còn nhỏ. Chỉ là tối hơn.'], [ME, 'Điện bị cắt từ ngày bà mất. Phải tìm cái đèn.']);
      G.sfx('dog'); await G.wait(1800);
      await G.say([ME, 'Con chó nhà ai sủa… rồi im bặt.']);
    },
    spots: [
      { id: 'bantho', name: 'Bàn thờ Thiên', x: 130, y: 540, w: 140, h: 360, wx: 320,
        act: async (G) => {
          if (!G.flag('got_diem')) { G.set('got_diem'); G.give('diem');
            await G.say([ME, 'Bàn thờ Thiên. Nhang tàn từ lâu.'], [ME, 'Trong hộc có hộp diêm. Bà vẫn để chỗ cũ.']);
          } else if (ch(G) >= 5 && !G.flag('got_nhang')) { G.set('got_nhang'); G.give('nhang');
            await G.say([ME, 'Trong hộc còn một bó nhang. Tôi lấy ba nén.'], [ME, 'Ba nén cho người dưng. Bà vẫn dạy vậy.']);
          } else await G.say([ME, 'Ba chân nhang. Có ai đó đã cắm thêm một cây… còn đang cháy.']);
        } },
      { id: 'den', name: 'Cây đèn dầu', x: 1310, y: 520, w: 90, h: 170, wx: 1350,
        cond: (G) => !G.flag('got_den'),
        act: async (G) => { G.set('got_den'); G.give('den');
          await G.say([ME, 'Cây đèn dầu treo ở hiên. Còn dầu.']); } },
      { id: 'gieng', name: 'Giếng', x: 1510, y: 720, w: 300, h: 220, wx: 1460,
        act: async (G) => {
          if (G.has('dinh')) return G.useOn('dinh', 'gieng');
          if (!G.flag('look_gieng')) { G.set('look_gieng');
            await G.say([ME, 'Giếng cũ. Hồi nhỏ bà cấm tôi lại gần.']); G.sfx('drip'); await G.wait(900);
            await G.say([ME, 'Dưới đáy có tiếng nước nhỏ giọt. Đều đều, như ai đó đang đếm.']);
          } else await G.say([ME, 'Tôi không muốn nhìn xuống đó lần nữa.']);
        },
        use: { dinh: async (G) => {
          G.drop('dinh'); G.set('done2');
          await G.say([ME, 'Sắt thì thả xuống giếng. Tôi buông tay.']); G.sfx('drip'); await G.wait(1200);
          await G.say([ME, 'Không có tiếng rơi xuống nước. Rất lâu.']);
          await G.say([ME, 'Tôi cúi xuống nhìn.']); await G.scare('well');
          await G.say([ME, 'Dưới mặt nước có một người đàn ông ướt sũng đang ngước lên nhìn tôi.'], [ME, 'Áo sơ mi trắng. Như cái áo cha mặc trong ảnh thờ.']);
          await countVoice(G, 'Hai');
          await G.chapter(3);
        } } },
      { id: 'chaumai', name: 'Chậu mai', x: 410, y: 630, w: 140, h: 210, wx: 520,
        act: async (G) => {
          if (!G.flag('got_chia')) { G.set('got_chia'); G.give('chiaCua');
            await G.say([ME, '“Chìa khoá cửa bà để dưới chậu mai.”'], [ME, 'Đây rồi.']);
          } else await G.say([ME, 'Cây mai chết khô. Không ai tưới từ ngày bà nằm xuống.']);
        } },
      { id: 'cua', name: 'Cửa nhà', x: 600, y: 500, w: 680, h: 240, wx: 950, door: true, arrow: 'up',
        act: async (G) => {
          if (G.flag('cua_mo')) {
            if (!G.has('denSang')) return G.say([ME, 'Trong nhà tối om. Tôi cần đèn đã.']);
            G.sfx('door'); return G.go('giantho', 960);
          }
          if (G.has('chiaCua')) return G.useOn('chiaCua', 'cua');
          G.sfx('locked'); await G.say([ME, 'Cửa khoá. Bà nói chìa để đâu đó… trong thư.']);
        },
        use: { chiaCua: async (G) => { G.set('cua_mo'); G.drop('chiaCua'); G.sfx('unlock');
          await G.say([ME, 'Ổ khoá kêu một tiếng dài, như tiếng thở.']);
          if (!G.has('denSang')) await G.say([ME, 'Bên trong đen kịt. Phải thắp đèn trước khi vào.']);
        } } },
      { id: 'raKho', name: 'Nhà kho', x: 1810, y: 560, w: 110, h: 360, wx: 1790, door: true,
        cond: (G) => ch(G) >= 2,
        act: async (G) => {
          if (G.flag('kho_mo')) { G.sfx('door'); return G.go('kho', 420); }
          G.sfx('locked');
          await G.say([ME, 'Nhà kho bên hông. Cửa cài then, khoá bằng ổ khoá số bốn vòng của ông nội.'], [ME, 'Bà hay nói: ông đặt số gì cũng là năm dựng nhà.']);
          G.openWheels({ title: 'Ổ khoá nhà kho', sub: 'Bốn vòng số bằng đồng.', values: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], code: SHED_CODE,
            ok: async (G) => { G.set('kho_mo'); G.sfx('unlock'); await G.say([ME, 'Một, chín, bốn, sáu. Ổ khoá bật ra.']); } });
        } },
      { id: 'raVuon', name: 'Lối ra vườn sau', x: 0, y: 560, w: 115, h: 420, wx: 160, door: true,
        cond: (G) => ch(G) >= 6,
        act: (G) => G.go('vuon', 1700) },
    ],
    draw: (G, ctx) => { if (!G.flag('got_den')) G.drawLamp(ctx, 1355, 520); },
  },

  giantho: {
    name: 'Gian thờ', bg: 'giantho', dark: 0.72, floor: 985, minX: 200, maxX: 1720, startX: 960, amb: 'inside', step: 'wood',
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
          if (G.has('toc')) return G.useOn('toc', 'banthoto');
          if (G.has('batGao')) return G.useOn('batGao', 'banthoto');
          if (ch(G) >= 2 && !G.flag('look_anhminh')) { G.set('look_anhminh');
            return G.say([ME, 'Ảnh của tôi vẫn ở đó, cạnh ảnh cha. Khung gỗ, kính mờ, như đã đặt ở đây nhiều năm.'], [ME, 'Tôi không dám chạm vào.']);
          }
          if (!G.flag('anh_lat')) { G.set('anh_lat');
            await G.say([ME, 'Ảnh thờ ông, ảnh thờ cha. Và ảnh bà, còn mới.'], [ME, 'Ảnh ông bị úp mặt xuống bàn.']);
            G.sfx('wood'); await G.say([ME, 'Tôi dựng lại. Ông nhìn tôi, mắt mở to hơn tôi nhớ.']);
          } else if (G.flag('anh_lat2') && !G.flag('anh_dung2')) { G.set('anh_dung2'); G.sfx('wood');
            await G.say([ME, 'Tôi dựng lại lần nữa. Lần này tôi không nhìn vào mắt ông.']);
          } else await G.say([ME, 'Khói nhang đứng thẳng, không lay. Trong nhà không có gió.']);
        },
        use: {
          toc: async (G) => {
            G.drop('toc');
            await G.say([ME, 'Tóc thì hoá bằng lửa đèn trên bàn thờ.'], [ME, 'Tôi châm lọn tóc vào ngọn đèn thờ.']);
            G.sfx('match'); G.flicker(); await G.wait(800);
            await G.say([ME, 'Tóc cháy xèo, xoăn lại. Mùi khét lẫn mùi bồ kết.'], [ME, 'Mảnh khăn tang cháy sau cùng. Chữ “Hạnh” đỏ lên rồi tắt.']);
            G.sfx('sigh'); await G.wait(1200);
            await G.say([ME, 'Có tiếng đàn bà thở dài. Không phải bà nội.'], [ME, 'Hạnh là ai?']);
            await countVoice(G, 'Ba');
            await G.chapter(4);
          },
          batGao: async (G) => {
            G.drop('batGao');
            await G.say([ME, 'Bát úp thì lật ngửa, đổ gạo cho đầy, dâng lên tổ tiên.'], [ME, 'Tôi đặt bát gạo giữa bàn thờ, khấn ông bà.']);
            G.sfx('bowl'); await G.wait(1400); G.sfx('creak');
            await G.say([ME, 'Rắc.'], [ME, 'Kính trên ảnh ông nội nứt một đường chéo, từ mắt xuống cằm.']);
            G.sfx('lid'); await G.wait(500);
            await G.say([ME, 'Khung ảnh bung nẹp sau. Có một cuốn sổ mỏng kẹp sau lưng ảnh.']);
            G.give('socai');
            await countVoice(G, 'Bốn');
            await G.say([ME, 'Sổ cái của ông. Ông giấu nó sau lưng chính tấm ảnh của mình.']);
            await G.read('socai'); G.set('read_socai');
            await G.say([ME, 'Ông nội không chỉ quỵt tiền công.'], [ME, 'Ông báo lính để khỏi phải trả. Vợ con thầy Sáu chết cháy vì bốn mươi đồng bạc.'], [ME, 'Bà biết. Bà để dành cả đời, dưới đáy rương.']);
            await G.chapter(5);
          },
        } },
      { id: 'ngach', name: 'Ngạch cửa', x: 560, y: 905, w: 800, h: 75, wx: 960,
        cond: (G) => ch(G) >= 2 && !G.flag('got_dinh'),
        act: async (G) => {
          if (G.has('kim')) return G.useOn('kim', 'ngach');
          if (!G.flag('look_ngach')) { G.set('look_ngach');
            await G.say([ME, 'Ngạch cửa gỗ, ai ra vào cũng phải bước qua.'], [ME, 'Giữa ngạch có cái mũ đinh sắt, đóng ngược từ dưới lên. Đầu đinh nhọn chĩa lên trời.'], [ME, 'Tay không nhổ được. Cần cái kìm.']);
          } else await G.say([ME, 'Cái đinh ngược. Cần kìm mới nhổ được. Đồ nghề của ông chắc ở nhà kho.']);
        },
        use: { kim: async (G) => {
          G.set('got_dinh'); G.drop('kim'); G.sfx('creak2'); await G.wait(700);
          await G.say([ME, 'Tôi kẹp kìm, bẻ qua bẻ lại. Gỗ kêu như người rên.'], [ME, 'Cây đinh tuột ra, dài hơn tôi tưởng, quấn chỉ đỏ.']);
          G.give('dinh');
          await G.say([ME, 'Sổ của bà có dặn: sắt thì thả xuống giếng.']);
        } } },
      { id: 'tran', name: 'Lỗ trên trần', x: 1000, y: 110, w: 170, h: 90, wx: 1085,
        act: async (G) => {
          if (!G.flag('look_tran')) { G.set('look_tran');
            await G.say([ME, 'Một lỗ vuông trên trần, tối om. Hồi nhỏ bà nói đó là chỗ thông hơi.'], [ME, 'Tôi có cảm giác có gì đó đang nhìn xuống từ trong đó.']);
          } else await G.say([ME, 'Tôi không nhìn lên đó nữa.']);
        } },
      { id: 'raBep', name: 'Ra bếp', x: 120, y: 400, w: 260, h: 500, wx: 250, door: true, act: (G) => G.go('bep', 1650) },
      { id: 'raBuong', name: 'Vào buồng bà', x: 1600, y: 400, w: 170, h: 460, wx: 1690, door: true, act: (G) => G.go('buong', 260) },
      { id: 'raSan', name: 'Ra sân', x: 1400, y: 770, w: 240, h: 170, wx: 1520, door: true, always: true, arrow: 'down', act: (G) => { G.sfx('door'); return G.go('san', 950); } },
    ],
  },

  bep: {
    name: 'Bếp', bg: 'bep', dark: 0.75, floor: 955, minX: 170, maxX: 1700, startX: 1650, amb: 'inside', step: 'dirt',
    onEnter: async (G) => {
      if (!G.flag('intro_bep')) { G.set('intro_bep');
        await G.say([ME, 'Bếp lạnh tanh. Tro trong bếp vẫn còn hình ba ông táo.']);
        await G.wait(800); G.sfx('knock3');
        await G.say([ME, '…'], [ME, 'Có tiếng gõ. Ba tiếng. Từ cái lu gạo.']);
      }
      if (ch(G) === 4 && !G.flag('intro_bep4')) { G.set('intro_bep4');
        await G.say([ME, 'Tro trong bếp củi còn ấm. Tôi chưa nhóm lửa lại lần nào sau khi đốt cỗ quan tài.']);
      }
    },
    spots: [
      { id: 'lu', name: 'Lu gạo', x: 840, y: 650, w: 190, h: 210, wx: 900,
        act: async (G) => {
          if (!G.flag('got_so')) { G.set('got_so'); G.sfx('lid'); await G.wait(500);
            await G.say([ME, 'Tôi mở nắp lu. Không có gì ngoài gạo mốc.'], [ME, 'Tay tôi chạm phải cái gì đó cứng, vùi dưới đáy.']);
            G.give('so'); await G.say([ME, 'Cuốn sổ của bà. Bà giấu nó ở đây.'], ['', 'Bấm vào cuốn sổ trong túi đồ để đọc.']);
          } else if (ch(G) >= 4 && G.flag('got_bat') && !G.has('gao') && !G.has('batGao') && !G.flag('done4')) {
            G.sfx('lid'); G.give('gao'); await G.say([ME, 'Tôi bốc một nắm gạo. Lớp trên mốc xanh, bên dưới vẫn trắng.'], ['', 'Chọn cái bát rồi bấm nắm gạo để đổ vào.']);
          } else await G.say([ME, 'Gạo mốc. Tiếng gõ không lặp lại. Tôi mong nó đừng lặp lại.']);
        } },
      { id: 'thuoc', name: 'Cây thước trên vách', x: 1270, y: 280, w: 330, h: 80, wx: 1430,
        cond: (G) => !G.flag('got_thuoc'),
        act: async (G) => {
          if (!G.flag('got_so')) return G.say([ME, 'Một cây thước gỗ treo trên vách khói. Chữ đỏ, chữ đen.'], [ME, 'Tôi thấy không muốn đụng vào nó.']);
          G.set('got_thuoc'); G.give('thuoc');
          await G.say([ME, 'Thước của thầy Sáu. Gỗ lạnh như đá.'], ['', 'Bấm vào cây thước trong túi đồ để xem kỹ.']);
        } },
      { id: 'dao', name: 'Con dao phay', x: 600, y: 470, w: 110, h: 150, wx: 700,
        cond: (G) => ch(G) >= 3 && !G.flag('got_dao'),
        act: async (G) => { G.set('got_dao'); G.give('dao'); await G.say([ME, 'Dao phay của bà, treo trên vách. Lưỡi còn bén, không một vết rỉ.'], [ME, 'Như có người vẫn mài nó mỗi ngày.']); } },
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
          for (const it of ['quanTai', 'hinhNhan', 'coc']) if (G.has(it)) return G.useOn(it, 'cho');
          if (ch(G) === 4 && !G.flag('got_bat')) {
            if (G.has('cuoc')) return G.useOn('cuoc', 'cho');
            return G.say([ME, 'Tro còn ấm. Dưới lớp tro có cái gì tròn tròn, cứng. Bới tay không nổi, phải có cái cuốc.']);
          }
          await G.say([ME, 'Ba ông đầu rau. Tro lạnh.']);
        },
        use: {
          quanTai: async (G) => G.ending1(),
          cuoc: async (G) => {
            if (ch(G) < 4 || G.flag('got_bat')) return G.say([ME, 'Tro thôi. Không còn gì.']);
            G.set('got_bat'); G.sfx('dust'); await G.wait(700);
            await G.say([ME, 'Tôi cào lớp tro. Bên dưới, chôn giữa ba ông đầu rau, là một cái bát sứ úp sấp.'], [ME, 'Bát úp trong bếp. Nhà không còn ai ăn cơm.']);
            G.give('bat');
            await G.say([ME, 'Sổ của bà: bát úp thì lật ngửa, đổ gạo cho đầy.']);
          },
          hinhNhan: async (G) => {
            G.drop('hinhNhan'); G.drop('so'); G.sfx('match'); await G.wait(400); G.burn();
            await G.say([ME, 'Tôi đặt hình nhân lên lửa. Ba mươi ba vạch khắc đỏ lên từng vạch một, từ chân lên đầu.'], [ME, 'Khi vạch cuối cùng cháy, ngực tôi thắt lại. Như có ai bóp.']);
            G.sfx('breath'); await G.wait(1500);
            await G.say([ME, 'Rồi buông ra.']);
            await countVoice(G, 'Năm');
            await G.chapter(6);
          },
          coc: async (G) => {
            G.drop('coc'); G.sfx('match'); await G.wait(400); G.burn();
            await G.say([ME, 'Tre khô bắt lửa nhanh. Giấy bùa vàng cháy thành những con bướm tro bay lên mái.'], [ME, 'Từ trong lửa có tiếng nổ lốp bốp, như ai đó đang bẻ ngón tay.']);
            await countVoice(G, 'Sáu');
            await G.wait(800); G.sfx('steps');
            await G.say([VOICE, '“Còn một. Tao.”'], [ME, 'Tiếng bước chân đi từ gian thờ ra sân, rồi ra vườn sau. Về phía bến sông.']);
            await G.chapter(7);
          },
        } },
      { id: 'raGT', name: 'Về gian thờ', x: 1610, y: 350, w: 240, h: 520, wx: 1690, door: true, act: (G) => G.go('giantho', 260) },
    ],
    draw: (G, ctx) => {
      if (!G.flag('got_thuoc')) G.drawRuler(ctx, 1275, 300, 320);
      if (G.ch() >= 3 && !G.flag('got_dao')) G.drawKnife(ctx, 655, 480);
    },
  },

  buong: {
    name: 'Buồng bà', bg: 'buong', dark: 0.72, floor: 975, minX: 200, maxX: 1760, startX: 300, amb: 'inside', step: 'wood',
    onEnter: async (G) => {
      if (!G.flag('intro_buong')) { G.set('intro_buong');
        await G.say([ME, 'Buồng bà. Mùi dầu gió và trầu cau.'], [ME, 'Mùng vẫn buông, như bà chỉ vừa ngủ dậy.']);
      }
      if (ch(G) === 3 && !G.flag('intro_buong3')) { G.set('intro_buong3');
        await G.say([ME, 'Có mùi bồ kết. Bà không bao giờ gội đầu bằng bồ kết.'], [ME, 'Cái gương… hình như có chữ.']);
      }
    },
    spots: [
      { id: 'giuong', name: 'Giường bà', x: 800, y: 300, w: 560, h: 420, wx: 1000,
        act: async (G) => {
          if (ch(G) === 3 && !G.flag('got_toc')) {
            if (G.has('dao')) return G.useOn('dao', 'giuong');
            return G.say([ME, 'Cái gối của bà ướt đẫm, lạnh như vừa vớt dưới sông lên.'], [ME, 'Bên trong gối có cục gì cộm. Đường may kín mít, phải rạch ra.']);
          }
          if (!G.flag('look_giuong')) { G.set('look_giuong');
            await G.say([ME, 'Trên gối còn vết lõm. Tôi đặt tay lên. Nó ấm.']);
          } else await G.say([ME, 'Tôi không đụng vào cái gối nữa.']);
        },
        use: { dao: async (G) => {
          if (ch(G) !== 3 || G.flag('got_toc')) return G.say([ME, 'Không. Để yên giường của bà.']);
          G.set('got_toc'); G.drop('dao'); G.sfx('page'); await G.wait(500);
          await G.say([ME, 'Tôi rạch đường may. Vỏ trấu đổ ra, ướt nhẹp.'], [ME, 'Giữa đống trấu là một lọn tóc đàn bà, dài tới khuỷu tay, buộc bằng mảnh khăn tang.']);
          G.give('toc');
          await G.say([ME, 'Trên mảnh khăn thêu một chữ bằng chỉ đỏ: “Hạnh”.'], [ME, 'Bà nằm trên lọn tóc này năm mươi năm.']);
        } } },
      { id: 'guong', name: 'Gương', x: 600, y: 460, w: 130, h: 180, wx: 700,
        act: async (G) => {
          if (ch(G) >= 3 && !G.flag('read_guong')) { G.set('read_guong');
            await G.say([ME, 'Trên mặt gương có chữ viết bằng muội đèn. Viết ngược, như để người đứng trong gương đọc.']);
            return G.read('guong');
          }
          if (!G.flag('look_guong')) { G.set('look_guong');
            await G.say([ME, 'Gương cũ, tráng bạc đã bong.']); await G.scare('mirror');
            await G.say([ME, 'Phía sau tôi, trong gương…'], [ME, 'Tôi quay lại. Không có ai.'], [ME, 'Chắc tại cái mùng.']);
          } else await G.say([ME, 'Trong gương chỉ có tôi. Tôi nhìn lâu hơn mức cần thiết.']);
        } },
      { id: 'ruong', name: 'Rương gỗ', x: 1190, y: 730, w: 330, h: 210, wx: 1120,
        act: async (G) => {
          if (G.flag('ruong_mo')) {
            if (G.flag('read_socai') && !G.flag('got_tien')) { G.set('got_tien'); G.sfx('lid'); await G.wait(400);
              await G.say([ME, '“Cất dưới đáy rương.” Tôi gõ đáy rương. Tiếng gỗ rỗng.'], [ME, 'Nạy tấm ván lên: một túi vải nặng trĩu, tiền bạc cũ, và mảnh giấy chữ bà: “Tiền công thầy Sáu”.']);
              G.give('tien'); return;
            }
            return G.say([ME, 'Rương trống. Chỉ còn mùi long não.']);
          }
          await G.say([ME, 'Rương của bà. Ổ khoá có bốn vòng chữ xoay.']);
          G.openWheels({ title: 'Ổ khoá rương', sub: 'Bốn vòng chữ. Chữ khắc giống chữ trên cây thước.', values: CUNG.map((c) => c.n), code: CHEST_CODE.map((n) => CUNG.findIndex((c) => c.n === n)),
            ok: (G) => ROOMS.buong.onChest(G) });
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
    name: 'Gác', bg: 'gac', dark: 0.8, floor: 905, minX: 260, maxX: 1760, startX: 320, amb: 'attic', step: 'wood',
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
        use: { thuoc: async (G) => {
          if (G.flag('got_qt')) return G.say([ME, 'Đã đo rồi. Cái hốc trống không.']);
          await G.say([ME, 'Tôi dựng cây thước sát thân cột, từ chân cột lên.'], [ME, 'Món đồ nằm ở cung Kiếp. Cung Kiếp là vạch thứ mấy?']);
          G.openBeam({ title: 'Cột cái', sub: 'Tám vết khắc, đếm từ chân cột (trái) lên. Ấn vào vết nào?', answer: 5, ok: ROOMS.gac.onBeam, wrong: ROOMS.gac.onBeamWrong });
        } } },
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

  kho: {
    name: 'Nhà kho', bg: 'kho', dark: 0.72, floor: 950, minX: 380, maxX: 1760, startX: 420, amb: 'shed', step: 'dirt',
    onEnter: async (G) => {
      if (!G.flag('intro_kho')) { G.set('intro_kho');
        await G.say([ME, 'Nhà kho của ông. Đồ nghề treo đầy vách, phủ mạng nhện.'], [ME, 'Trong góc phải có một cái rương gỗ nhỏ, khoá bằng chốt gỗ. Không có lỗ chìa.']);
      }
      if (ch(G) === 5 && !G.flag('intro_kho5')) { G.set('intro_kho5'); G.sfx('creak');
        await G.say([ME, '“Chỗ mày cất đồ nghề của tao.”'], [ME, 'Cái rương nhỏ trong góc. Trên nắp có tám vết khắc.']);
      }
    },
    spots: [
      { id: 'kimVach', name: 'Cái kìm', x: 700, y: 400, w: 90, h: 130, wx: 745,
        cond: (G) => !G.flag('got_kim'),
        act: async (G) => { G.set('got_kim'); G.give('kim'); await G.say([ME, 'Cái kìm sắt của ông. Rỉ ở khớp nhưng còn chắc.']); } },
      { id: 'cuocVach', name: 'Cái cuốc', x: 480, y: 400, w: 120, h: 300, wx: 540,
        cond: (G) => !G.flag('got_cuoc'),
        act: async (G) => { G.set('got_cuoc'); G.give('cuoc'); await G.say([ME, 'Cái cuốc. Lưỡi mòn vẹt. Hồi nhỏ tôi thấy bà cuốc đất trồng rau với nó.']); } },
      { id: 'hop', name: 'Rương đồ nghề', x: 1700, y: 810, w: 210, h: 160, wx: 1660,
        act: async (G) => {
          if (G.flag('hop_mo')) return G.say([ME, 'Rương trống. Đáy rương có vết khắc tên: “Sáu”.']);
          if (ch(G) < 5) return G.say([ME, 'Cái rương nhỏ, gỗ mít, chốt gỗ không có lỗ chìa. Trên nắp có tám vết khắc.'], [ME, 'Không phải đồ của ông. Ông không bao giờ khắc đồ như vậy.']);
          if (G.has('thuoc')) return G.useOn('thuoc', 'hop');
          await G.say([ME, 'Tám vết khắc trên nắp. Phải đo bằng thước.']);
        },
        use: { thuoc: async (G) => {
          if (ch(G) < 5 || G.flag('hop_mo')) return G.say([ME, 'Chưa phải lúc.']);
          await G.say([ME, 'Tôi đặt cây thước dọc nắp rương. Đầu thước không vừa: chỗ khắc chỉ khớp khi lật ngược thước, đuôi thước nằm bên trái.'], [ME, 'Cung Hại, đếm từ đuôi thước.']);
          G.openBeam({ title: 'Nắp rương đồ nghề', sub: 'Tám vết khắc. Thước đặt ngược: đuôi thước ở bên trái. Ấn vào vết nào?', answer: 1,
            ok: ROOMS.kho.onBox, wrong: async (G) => { G.sfx('whisper'); G.flicker(); await G.say([ME, 'Chốt không nhúc nhích. Có tiếng cười khẽ, rất gần tai.']); } });
        } } },
      { id: 'bao', name: 'Bao tải', x: 975, y: 740, w: 130, h: 170, wx: 1040,
        act: async (G) => G.say([ME, 'Bao lúa giống từ năm nào. Chuột khoét lỗ, lúa đổ ra đã mọc mầm trắng như tóc.']) },
      { id: 'raSan2', name: 'Ra sân', x: 110, y: 300, w: 230, h: 600, wx: 400, door: true, act: (G) => { G.sfx('door'); return G.go('san', 1760); } },
    ],
    onBox: async (G) => {
      G.set('hop_mo'); G.sfx('lid'); await G.wait(600);
      await G.say([ME, 'Vạch thứ hai từ trái. Chốt gỗ tự trượt ra.'], [ME, 'Trong rương là đồ nghề thợ mộc: bào, đục, quấn vải dầu. Ông nội đã giữ lại không trả.']);
      G.give('doNghe');
      await G.say([ME, 'Dưới cùng là một hình người bằng gỗ, cỡ bàn tay.'], [ME, 'Dọc thân nó khắc ba mươi ba vạch. Ba mươi hai vạch đã bôi đỏ.']);
      G.give('hinhNhan');
      await G.say([ME, 'Gỗ thì đốt bằng lửa bếp nhà mình.']);
    },
  },

  vuon: {
    name: 'Vườn sau', bg: 'vuon', dark: 0.6, floor: 960, minX: 160, maxX: 1760, startX: 1700, amb: 'garden', step: 'dirt',
    onEnter: async (G) => {
      if (!G.flag('intro_vuon')) { G.set('intro_vuon');
        await G.say([ME, 'Vườn sau. Hai bụi tre già mọc sát nhau như một cái cổng.'], [ME, 'Mộ ông, mộ cha, mộ bà nằm cạnh nhau bên phải.']);
        G.sfx('bell'); await G.wait(800);
        await G.scare('mourners');
        await G.say([ME, 'Giữa hai bụi tre có một đoàn người quấn khăn tang trắng đi ngang, đầu cúi gằm, cầm đuốc.'], [ME, 'Không có tiếng chân. Không ai có mặt.'], [ME, 'Họ dừng lại trước một ngôi mộ, rồi tan vào sương.']);
      }
      if (ch(G) === 7 && !G.flag('intro_vuon7')) { G.set('intro_vuon7');
        await G.say([ME, 'Dấu chân bùn ướt in trên lối đất, đi về phía bên trái. Phía bến sông.']);
      }
    },
    spots: [
      { id: 'moKhai', name: 'Mộ ông nội', x: 1305, y: 690, w: 170, h: 130, wx: 1300,
        act: async (G) => { if (G.has('cuoc') && ch(G) === 6 && !G.flag('got_coc')) return G.useOn('cuoc', 'moKhai'); G.read('bia', 'khai'); },
        use: { cuoc: async (G) => { if (G.flag('got_coc')) return G.say([ME, 'Xong rồi. Để ông yên.']); G.sfx('whisper'); G.flicker(); await G.say([ME, 'Tôi vừa bổ nhát cuốc đầu tiên thì ngọn đèn lả đi.'], [ME, 'Không phải mộ này. Câu khắc là “con trai mày”: thầy Sáu nói với ông nội.']); } } },
      { id: 'moTam', name: 'Mộ cha', x: 1460, y: 630, w: 230, h: 230, wx: 1500,
        act: async (G) => {
          if (G.flag('got_coc')) return G.say([ME, 'Mộ cha. Chỗ đất mới xới đã khô lại.']);
          if (ch(G) === 6 && G.has('cuoc')) return G.useOn('cuoc', 'moTam');
          G.read('bia', 'tam');
          if (ch(G) === 6) await G.say([ME, 'Đoàn người khăn tang dừng ở đây. Cỏ trên mộ cha cháy vàng thành một vòng tròn.']);
        },
        use: { cuoc: async (G) => {
          if (ch(G) !== 6 || G.flag('got_coc')) return G.say([ME, 'Không. Để cha yên.']);
          G.set('got_coc'); G.drop('cuoc'); G.sfx('dust'); await G.wait(800);
          await G.say([ME, '“Chỗ con trai mày nằm.” Con trai của ông nội là cha tôi.'], [ME, 'Tôi cuốc giữa vòng cỏ cháy. Chưa sâu một gang tay, lưỡi cuốc chạm phải tre.']);
          G.give('coc');
          await G.say([ME, 'Một cây cọc tre vót nhọn, quấn giấy bùa vàng, đóng thẳng xuống chỗ ngực của người nằm dưới.'], [ME, 'Tre thì đốt bằng lửa bếp nhà mình.']);
        } } },
      { id: 'moLanh', name: 'Mộ bà', x: 1700, y: 660, w: 190, h: 220, wx: 1740,
        act: async (G) => { if (G.has('cuoc') && ch(G) === 6 && !G.flag('got_coc')) return G.useOn('cuoc', 'moLanh'); G.read('bia', 'lanh'); },
        use: { cuoc: async (G) => { if (G.flag('got_coc')) return G.say([ME, 'Để bà yên.']); G.sfx('sigh'); await G.say([ME, 'Không. Không phải bà. Bà mới nằm xuống được bốn mươi chín ngày.']); } } },
      { id: 'tre', name: 'Bụi tre và bàn nhang đá', x: 900, y: 650, w: 160, h: 220, wx: 860,
        act: async (G) => { G.sfx('creak2'); await G.say([ME, 'Tre cọ vào nhau kẽo kẹt. Ông nội từng cấm tôi vào sâu trong đó.'], [ME, 'Giữa hai bụi tre có một bàn nhang đá bể. Không biết ai đặt.']); } },
      { id: 'raSan3', name: 'Về sân trước', x: 1740, y: 885, w: 180, h: 90, wx: 1740, door: true, arrow: 'down', act: (G) => G.go('san', 200) },
      { id: 'raBen', name: 'Ra bến sông', x: 0, y: 760, w: 150, h: 260, wx: 190, door: true,
        cond: (G) => ch(G) >= 7,
        act: (G) => G.go('bensong', 1650) },
    ],
  },

  bensong: {
    name: 'Bến sông', bg: 'bensong', dark: 0.48, floor: 955, minX: 260, maxX: 1760, startX: 1650, amb: 'river', step: 'wood',
    onEnter: async (G) => {
      if (!G.flag('intro_ben')) { G.set('intro_ben');
        await G.say([ME, 'Bến sông. Trời sắp rạng. Xa xa có mấy ngọn đèn hoa đăng còn trôi từ tối.']);
        await G.scare('carpenter_ben');
        await G.say([ME, 'Cuối cầu ván có một người đứng quay lưng về phía tôi. Áo bà ba, khăn đóng. Tay cầm thước.'], [ME, 'Bùn trên chân ông ta còn ướt.']);
        await G.say(['', 'Chuẩn bị xong thì ra cuối cầu ván. Lựa chọn ở đó sẽ quyết định kết thúc.']);
      }
    },
    spots: [
      { id: 'xuong', name: 'Chiếc xuồng', x: 1020, y: 650, w: 640, h: 160, wx: 1300,
        act: async (G) => {
          if (!G.flag('got_den_giay')) { G.set('got_den_giay'); G.give('denGiay');
            return G.say([ME, 'Chiếc xuồng buộc vào cọc. Trong khoang còn mấy chiếc đèn hoa đăng bằng giấy, người làng thả rằm còn dư.'], [ME, 'Tôi lấy một chiếc.']);
          }
          await G.say([ME, 'Nước đọng dưới khoang xuồng phản chiếu bầu trời. Trong đó không có bóng tôi.']);
        } },
      { id: 'cau', name: 'Cuối cầu ván', x: 160, y: 700, w: 420, h: 220, wx: 520,
        act: async (G) => {
          await G.say([ME, 'Tôi bước ra cuối cầu. Người đó vẫn đứng quay lưng, cách tôi một sải tay.'], [VOICE, '“Bảy. Chỗ tao nằm. Mày tới đây làm gì?”']);
          G.openChoice();
        } },
      { id: 'raVuon2', name: 'Về vườn sau', x: 1790, y: 820, w: 130, h: 250, wx: 1740, door: true, act: (G) => G.go('vuon', 200) },
    ],
  },
};

if (typeof module !== 'undefined') module.exports = { ITEMS, ROOMS, NOTEBOOK, RIDDLES, LEDGER, TOMBS, CUNG, CHEST_CODE, SHED_CODE, CHAPTERS, INTRO, ENDING_CH1, ENDINGS };
