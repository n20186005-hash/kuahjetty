export const checkedOn = '2026-12-08';

type RatingSource = { stars: number; count: string; url: string; source: string; month?: string };

export const sourcedRatings: Record<string, RatingSource> = {
  'ayer-hangat': { stars: 2.3, count: '6', url: 'https://www.google.com/maps?cid=15818364583142572270', source: 'Google Maps' },
  'beras-terbakar': { stars: 4.0, count: '3,639', url: 'https://www.google.com/maps?cid=4354095479726776440', source: 'Google Maps' },
  'chogm-park': { stars: 4.2, count: '393', url: 'https://www.google.com/maps?cid=14317856629519473525', source: 'Google Maps' },
  'crocodile-adventureland': { stars: 4.5, count: '5,776', url: 'https://www.google.com/maps?cid=13827811285510709444', source: 'Google Maps' },
  'galeria-perdana': { stars: 4.2, count: '1,029', url: 'https://www.google.com/maps?cid=6691648944726121479', source: 'Google Maps' },
  'gua-kelawar': { stars: 4.2, count: '1,390', url: 'https://www.google.com/maps?cid=13350761487772430974', source: 'Google Maps' },
  'gunung-raya': { stars: 4.3, count: '332', url: 'https://www.google.com/maps?cid=15034717650030273717', source: 'Google Maps' },
  'kompleks-kraf': { stars: 4.2, count: '1,368', url: 'https://www.google.com/maps?cid=10603930372639379408', source: 'Google Maps' },
  'kuah-night-market': { stars: 4.2, count: '3,180', url: 'https://www.google.com/maps?cid=15766965892781562656', source: 'Google Maps' },
  'kubang-badak': { stars: 5.0, count: '4', url: 'https://www.google.com/maps?cid=7406242891530244870', source: 'Google Maps' },
  'laman-padi': { stars: 4.1, count: '999', url: 'https://www.google.com/maps?cid=17734484240695799595', source: 'Google Maps' },
  'maha-tower': { stars: 4.3, count: '2,532', url: 'https://www.google.com/maps?cid=14524745553145332927', source: 'Google Maps' },
  'mahsuri': { stars: 4.0, count: '4,027', url: 'https://www.google.com/maps?cid=9903409652898590743', source: 'Google Maps' },
  'mardi-agro-park': { stars: 4.2, count: '1,568', url: 'https://www.google.com/maps?cid=6228469706278272810', source: 'Google Maps' },
  'oriental-village': { stars: 4.2, count: '758', url: 'https://www.google.com/maps?cid=2101049694891506974', source: 'Google Maps' },
  'pantai-cenang': { stars: 4.4, count: '2,597', url: 'https://www.google.com/maps?cid=14118879428285522179', source: 'Google Maps' },
  'pantai-kok': { stars: 3.9, count: '280', url: 'https://www.google.com/maps?cid=5023945017021912586', source: 'Google Maps' },
  'pantai-tengah': { stars: 4.1, count: '312', url: 'https://www.google.com/maps?cid=11270751513111706350', source: 'Google Maps' },
  'paradise-101': { stars: 4.4, count: '1,127', url: 'https://www.google.com/maps?cid=9539381019074402764', source: 'Google Maps' },
  'pasir-hitam': { stars: 3.6, count: '1,751', url: 'https://www.google.com/maps?cid=13565668483581050233', source: 'Google Maps' },
  'pulau-beras-basah': { stars: 4.2, count: '252', url: 'https://www.google.com/maps?cid=13236687385285548077', source: 'Google Maps' },
  'pulau-singa-besar': { stars: 4.7, count: '44', url: 'https://www.google.com/maps?cid=14933609528942291914', source: 'Google Maps' },
  'skycab': { stars: 4.5, count: '30,818', url: 'https://www.google.com/maps?cid=16308972461261830782', source: 'Google Maps' },
  'tanjung-rhu-mangrove-jetty': { stars: 4.6, count: '636', url: 'https://www.google.com/maps?cid=2992641388018818741', source: 'Google Maps' },
  'telaga-harbour': { stars: 4.3, count: '2,793', url: 'https://www.google.com/maps?cid=16345609577763946438', source: 'Google Maps' },
  'wildlife-park': { stars: 4.4, count: '6,494', url: 'https://www.google.com/maps?cid=13155276034303672812', source: 'Google Maps' },
};

export const addedPhotoCredits: Record<string, { name: string; url: string }> = {
  'chogm-park': { name: 'Penang Travel Tips', url: 'https://www.penang-traveltips.com/malaysia/kedah/langkawi/kuah/chogm-park.htm' },
  'gunung-raya': { name: 'ButterflyCircle', url: 'https://butterflycircle.blogspot.com/2017/07/a-whirlwind-weekend-in-langkawi.html' },
  'pulau-beras-basah': { name: 'Farid Wahab / The Star', url: 'https://www.thestar.com.my/metro/metro-news/2026/04/07/hopping-good-time-in-langkawi' },
  'kuah-night-market': { name: 'Langkawi Trips / Langkawi Insight', url: 'https://www.langkawi-insight.com/langkawi_0000bb.htm' },
  'gua-kelawar': { name: 'Sains Humanika (UTM)', url: 'https://sainshumanika.utm.my/index.php/sainshumanika/article/download/1717/910/5439#page=5' },
  'tanjung-rhu-mangrove-jetty': { name: 'Cain Ingram', url: 'https://www.caingram.com/Malaysia/Langkawi_htm/tanjung_rhu_beach.htm' },
};
