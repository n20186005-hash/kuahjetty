import planningText from './nearby-planning.tsv?raw';

const rows = new Map(planningText.trim().split(/\r?\n/).map((line) => {
  const [slug, type, zone, hoursMode, feeMode, minutes, highlightMs, highlightEn, highlightZh, adviceMs, adviceEn, adviceZh] = line.split('|');
  return [slug, { type, zone, hoursMode, feeMode, minutes, highlight: [highlightMs, highlightEn, highlightZh], advice: [adviceMs, adviceEn, adviceZh] }] as const;
}));

const types: Record<string, string[]> = {
  landmark: ['Mercu tanda', 'Landmark', '地標'],
  park: ['Taman bandar', 'Town park', '市區公園'],
  worship: ['Tempat ibadat', 'Place of worship', '宗教場所'],
  viewpoint: ['Tempat tinjau', 'Viewpoint', '觀景景點'],
  theme: ['Tarikan rekreasi', 'Leisure attraction', '休閒設施'],
  geopark: ['Tapak geotaman', 'Geopark site', '地質公園景點'],
  museum: ['Galeri dan pameran', 'Gallery and exhibits', '展館'],
  waterfall: ['Air terjun dan laluan hutan', 'Waterfall and forest trail', '瀑布與林間步道'],
  beach: ['Pantai', 'Beach', '海灘'],
  jetty: ['Jeti atau marina', 'Jetty or marina', '碼頭或遊艇港'],
  heritage: ['Tapak warisan', 'Heritage site', '歷史文化景點'],
  agro: ['Tapak agropelancongan', 'Agritourism site', '農業旅遊景點'],
  market: ['Pasar malam', 'Night market', '夜市'],
  cave: ['Gua batu kapur', 'Limestone cave', '石灰岩洞穴'],
};

const stays: Record<string, string[]> = {
  kuah: ['Pilih bandar Kuah atau sekitar Jetty Point jika feri menentukan jadual. Kawasan pusat bandar memudahkan makan malam dan berjalan ke hentian pesisir.', 'Stay in Kuah town or near Jetty Point if the ferry sets your schedule. The town centre makes dinner and waterfront stops easy to combine.', '行程以渡輪為主，可住在瓜鎮市區或 Jetty Point 一帶；住市區方便用餐，再散步去海旁景點。'],
  kilim: ['Pilih Kampung Kilim atau Air Hangat jika bot bertolak awal. Jika menginap di Kuah, atur kenderaan ke jeti sebenar pada baucar.', 'Choose Kampung Kilim or Air Hangat for an early boat. From a Kuah hotel, arrange transport to the specific jetty on your voucher.', '搭早班船可住基里姆村或艾爾漢加特一帶。若住瓜鎮，叫車時直接使用憑證列明的登船碼頭。'],
  north: ['Pilih Tanjung Rhu atau Air Hangat untuk jadual pesisir utara. Tentukan kenderaan pulang terlebih dahulu jika mahu kekal hingga petang.', 'Base yourself in Tanjung Rhu or Air Hangat for north-coast visits. Arrange the return ride first if you plan to stay until late afternoon.', '北岸行程可住丹絨魯或艾爾漢加特一帶。若要待到傍晚，先安排回程交通。'],
  west: ['Pilih Pantai Kok atau Telaga Harbour jika lawatan tertumpu di kaki Machinchang. Pantai Cenang sesuai jika anda mahu lebih banyak pilihan tempat makan selepas kembali.', 'Choose Pantai Kok or Telaga Harbour for visits around the foot of Machinchang. Cenang is a handy base if you want more dinner choices afterwards.', '若主要遊覽馬西岡山腳與遊艇港，可住科克海灘或特拉加港一帶；回程想多些用餐選擇，可住珍南。'],
  inland: ['Pilih Ulu Melaka untuk beberapa hentian pedalaman dalam sehari. Jika menginap di Kuah, atur perjalanan pulang lebih awal untuk lawatan malam.', 'Choose Ulu Melaka for several inland stops in one day. If staying in Kuah, arrange transport back in advance for an evening visit.', '一天安排多個內陸景點，可住烏魯馬六甲一帶。若住瓜鎮又要夜遊，提前安排回程車。'],
  cenang: ['Pilih penginapan di Jalan Pantai Cenang untuk makan dan bergerak dengan berjalan kaki. Pilih bahagian Pantai Tengah jika anda mahu bermula lebih hampir dengan pesisir selatan.', 'Stay along Jalan Pantai Cenang for meals and walking access. Choose Pantai Tengah if you want to start closer to the southern shore.', '想步行用餐和逛街，可住珍南海灘路一帶；想離南側沙岸較近，可選中央海灘。'],
  islands: ['Menginap di tanah besar Langkawi, berhampiran kawasan berlepas yang dinyatakan dalam baucar bot. Jadual lawatan pulau bermula dan berakhir pada waktu yang ditetapkan pengendali.', 'Stay on the main island near the departure area shown on your voucher. Plan accommodation around the operator’s outbound and return schedule.', '住宿排在蘭卡威本島、靠近船票寫明的出發區域，並以船家安排的出航和回程時間規劃。'],
};

const access: Record<string, string[]> = {
  daylight: ['Waktu lawatan disaran pada siang hari. Ikut papan tanda akses di lokasi.', 'Plan an outdoor visit in daylight and follow posted access signs.', '建議安排白天遊覽，出入依現場通行標示。'],
  gate: ['Jadualkan lawatan mengikut notis akses di pintu masuk. Semak kemas kini daripada pengendali sebelum bertolak.', 'Use the entrance notice for access times and check the operator’s updates before setting out.', '按入口公告安排入場，出發前先看管理方的最新通行資訊。'],
  worship: ['Pilih waktu di luar solat berjemaah untuk bertanya tentang lawatan.', 'Ask about visitor access outside congregational prayer times.', '避開集體禮拜時段，在入口詢問參觀安排。'],
  operator: ['Pilih sesi pada jadual pengendali dan semak waktu kemasukan terakhir sebelum berangkat.', 'Choose a session from the operator’s schedule and check the last admission time before leaving.', '依業者公布的時段安排，出門前先看最後入場時間。'],
  boat: ['Gunakan masa daftar masuk dan bertolak yang tertera pada baucar bot. Tambahkan masa untuk perjalanan balik mengikut pakej.', 'Use the check-in and departure times on your boat voucher. Allow for the return time in your package.', '依船票憑證上的報到與出發時間安排，並留出套裝航程的回程時間。'],
  shops: ['Rancang mengikut waktu kedai dan tiket pengalaman yang dipilih. Jika menaiki SkyCab, utamakan slot daftar masuk anda.', 'Plan around your chosen shops and booked attractions. Give your SkyCab check-in priority if riding the cable car.', '依要逛的店鋪及預約設施安排；已訂纜車就先以報到時段為準。'],
};

const admission: Record<string, string[]> = {
  public: ['Rancang lawatan di laluan awam. Tempahan aktiviti, tempat letak kereta atau khidmat pengendali dikira berasingan apabila digunakan.', 'Use the public access for your visit. Booked activities, parking or operator services are separate when used.', '從公共通道遊覽；參加活動、使用停車場或業者服務時，各自依收費辦理。'],
  entry: ['Gunakan pintu pelawat dan baca papan bayaran di situ sebelum menggunakan kemudahan tambahan.', 'Use the visitor entrance and read any fee board before using additional facilities.', '從遊客入口進場，使用額外設施前先看現場收費牌。'],
  worship: ['Tanya petugas tentang akses pelawat. Gunakan saluran sumbangan di masjid jika anda mahu menyumbang.', 'Ask staff about visitor access. Use the mosque’s donation channel if you wish to contribute.', '參觀方式向現場人員詢問；若想捐獻，使用寺方提供的捐款管道。'],
  ticket: ['Semak kategori umur, dokumen pengenalan dan aktiviti yang termasuk pada tiket pengendali sebelum membayar.', 'Check age categories, ID requirements and included activities on the operator’s ticket before paying.', '付款前按業者票券核對年齡、身分證明及包含的活動。'],
  shopping: ['Bayar barangan di gerai masing-masing. Semak bayaran berasingan untuk bengkel atau pengalaman yang ditempah.', 'Pay individual stalls for purchases and check separate fees for any booked workshop or activity.', '向各攤位或店家付款，預約工作坊或活動時另看費用。'],
  boat: ['Bandingkan harga satu tempat duduk dengan sewa satu bot. Semak senarai persinggahan dan bayaran yang dibayar di lokasi.', 'Compare per-seat fares with a private boat. Check the listed stops and any fees payable separately on site.', '比較拼船每人費用與包船總價，並查看停靠點和是否有現場另付費項目。'],
  cave: ['Semak baris Gua Kelawar pada tempahan. Tambang bot dan tiket gua boleh disenaraikan sebagai caj berasingan.', 'Check the Bat Cave line on the booking. The boat fare and cave entry may be listed as separate charges.', '核對訂單上的蝙蝠洞項目，船費和洞穴入場費可能分開列明。'],
};

export function planningFor(slug: string, languageIndex: number) {
  const row = rows.get(slug);
  if (!row) return undefined;
  return {
    type: types[row.type][languageIndex],
    minutes: row.minutes,
    highlight: row.highlight[languageIndex],
    advice: row.advice[languageIndex],
    stay: stays[row.zone][languageIndex],
    access: access[row.hoursMode][languageIndex],
    admission: admission[row.feeMode][languageIndex],
  };
}
