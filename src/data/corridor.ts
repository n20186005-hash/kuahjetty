type Translation = [string, string, string];

export const boatSources = {
  kilim: 'https://mangrovetourlangkawi.com/how-it-works/',
  rhu: 'https://astralisescape.com/en/tours/mangrove',
  islands: 'https://langkawitropical.my/tour-package/island-hopping/',
};

const map = (query: string) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query + ', Langkawi, Kedah');

export const jetties = {
  kilim: { name: 'Jeti Pelancongan Sungai Kilim', map: map('Kilim Geoforest Park Jetty, Kampung Kilim') },
  rhu: { name: 'Tanjung Rhu Mangrove Jetty', map: 'https://www.google.com/maps/place/Tanjung+Rhu+Mangrove+Jetty/@6.4553572,99.8257758,17z/data=!4m6!3m5!1s0x304c7c90d94680a7:0x2987ff7c98fe5eb5!8m2!3d6.4553572!4d99.8257758!16s%2Fg%2F11f1zlvn__' },
  baru: { name: 'Teluk Baru Jetty', map: map('Teluk Baru Jetty, Pantai Tengah') },
  tuba: { name: 'Tuba Jetty (Marble)', map: map('Jeti Marble, Kuah') },
};

type Boarding = { keys: (keyof typeof jetties)[]; text: Translation; source: string };
const kilim: Boarding = {
  keys: ['kilim', 'rhu'],
  text: [
    'Untuk tempahan Langkawi Island Cruises dari Kampung Kilim, tunjukkan baucar di Checkpoint No. 3. Jika baucar menyebut Tanjung Rhu, gunakan pin jeti di Jalan Tanjung Rhu dan ikut arahan kru.',
    'For Langkawi Island Cruises boat bookings from Kampung Kilim, show your voucher at Checkpoint No. 3. If your voucher says Tanjung Rhu, use the jetty pin on Jalan Tanjung Rhu and follow your crew’s instructions.',
    '若訂的是 Langkawi Island Cruises 從基里姆村出發的船遊，在 Checkpoint No. 3 出示憑證。若憑證寫丹絨魯出發，請使用 Jalan Tanjung Rhu 的碼頭定位，再依船家指示報到。',
  ],
  source: boatSources.kilim,
};
const rhu: Boarding = {
  keys: ['rhu'],
  text: [
    'Gunakan pin Jeti Bakau Tanjung Rhu untuk pakej yang bertolak dari Tanjung Rhu. Semak waktu daftar masuk dan jeti pulang pada baucar.',
    'Use the Tanjung Rhu Mangrove Jetty pin for a tour departing Tanjung Rhu. Check the voucher for your check-in time and return jetty.',
    '預訂從丹絨魯出發的船遊時，請使用丹絨魯紅樹林碼頭定位，並依憑證確認報到時間和回程碼頭。',
  ],
  source: boatSources.rhu,
};
const islands: Boarding = {
  keys: ['baru', 'tuba'],
  text: [
    'Langkawi Tropical menyenaraikan Jeti Teluk Baru bagi kawasan Cenang dan Tuba Jetty (Marble) bagi kawasan Kuah. Pilih jeti yang tertera pada baucar pengendali anda.',
    'Langkawi Tropical lists Teluk Baru Jetty for the Cenang area and Tuba Jetty (Marble) for Kuah. Follow the departure point on your own operator’s voucher.',
    'Langkawi Tropical 列出的珍南一帶集合點是德祿巴魯碼頭，瓜鎮一帶則是 Tuba Jetty（Marble）。請依自己的業者憑證選碼頭。',
  ],
  source: boatSources.islands,
};
export const boardingByPlace: Record<string, Boarding> = {
  'kilim-geoforest-park': kilim, 'gua-kelawar': kilim,
  'tanjung-rhu': rhu, 'tanjung-rhu-mangrove-jetty': rhu,
  'dayang-bunting': islands, 'pulau-singa-besar': islands, 'pulau-beras-basah': islands,
};

export const routes: { title: Translation; plan: Translation; stops: string[] }[] = [
  {
    title: ['Pesisir dan pekan Kuah', 'Kuah waterfront and town', '瓜鎮海旁與市區'],
    plan: ['Berjalan dari Jeti Kuah ke Dataran Lang dan Taman Lagenda. Teruskan ke masjid atau Menara Maha, kemudian ke pasar malam pada Rabu atau Sabtu.',
      'Walk from Kuah Jetty to Eagle Square and Lagenda Park. Continue to the mosque or Maha Tower, then visit the night market on Wednesday or Saturday.',
      '從瓜鎮碼頭步行到巨鷹廣場和傳奇公園，再往清真寺或瑪哈塔。星期三或六可接著去夜市吃晚餐。'],
    stops: ['dataran-lang', 'taman-lagenda', 'masjid-al-hana', 'maha-tower', 'kuah-night-market'],
  },
  {
    title: ['Sungai Kilim dan gua batu kapur', 'Kilim River and limestone caves', '基里姆河口與石灰岩洞'],
    plan: ['Utamakan waktu bot. Pilih pakej yang singgah di Gua Kelawar, kemudian lawati Galeria Perdana atau air terjun jika masih sempat.',
      'Plan around your boat departure. Pick a tour that stops at Bat Cave, then visit Galeria Perdana or the waterfall if you have time.',
      '先把船遊時段訂好，挑有停靠蝙蝠洞的行程。回岸後有時間，再選首相珍藏館或榴槤瀑布。'],
    stops: ['kilim-geoforest-park', 'gua-kelawar', 'galeria-perdana', 'durian-perangin'],
  },
  {
    title: ['Pesisir utara Tanjung Rhu', 'Tanjung Rhu north coast', '丹絨魯北岸'],
    plan: ['Jika baucar menetapkan jeti Tanjung Rhu, mulakan dengan bot. Selepas pulang, singgah di pantai awam dan sambung dengan Pantai Pasir Hitam atau Kompleks Kraf.',
      'If your voucher specifies Tanjung Rhu, take the boat first. After returning, visit the public beach and choose Black Sand Beach or the Craft Complex as your next stop.',
      '憑證寫丹絨魯出發，就先搭船。回岸後走公共海灘，接著選黑沙海灘或工藝中心順遊。'],
    stops: ['tanjung-rhu-mangrove-jetty', 'tanjung-rhu', 'pasir-hitam', 'kompleks-kraf'],
  },
];
