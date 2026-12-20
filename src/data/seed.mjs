// Örnek veri. Faz 1 prototipi içindir; gerçek mekan bilgileri değildir.
// Yapı, ileride dinamik backend'in döneceği JSON ile birebir aynı tutulmalıdır.

export const site = {
  name: 'Restorandan Gelsin',
  domain: 'https://www.restorandangelsin.com',
  tagline: 'Yemek kapınızda, sıcak ve taze',
  phone: '0212 345 67 89',
  whatsapp: '902123456789'
};

export const categories = [
  { slug: 'pizza', name: 'Pizza', icon: 'pizza', tint: '#fff1d6' },
  { slug: 'burger', name: 'Burger', icon: 'burger', tint: '#ffe6cf' },
  { slug: 'kebap', name: 'Kebap & Döner', icon: 'kebap', tint: '#ffe0dc' },
  { slug: 'pide-lahmacun', name: 'Pide & Lahmacun', icon: 'lahmacun', tint: '#fde3cf' },
  { slug: 'ev-yemekleri', name: 'Ev Yemekleri', icon: 'tencere', tint: '#ffe0e8' },
  { slug: 'tavuk', name: 'Tavuk', icon: 'tavuk', tint: '#fff0d9' },
  { slug: 'deniz-urunleri', name: 'Deniz Ürünleri', icon: 'balik', tint: '#dff0ff' },
  { slug: 'cig-kofte-durum', name: 'Çiğ Köfte & Dürüm', icon: 'durum', tint: '#f7ecd9' },
  { slug: 'kahvalti', name: 'Kahvaltı', icon: 'kahvalti', tint: '#fff6d3' },
  { slug: 'tatli', name: 'Tatlı', icon: 'tatli', tint: '#ffe3ee' },
  { slug: 'kahve', name: 'Kahve & İçecek', icon: 'kahve', tint: '#f3e6dc' },
  { slug: 'saglikli', name: 'Salata & Sağlıklı', icon: 'salata', tint: '#e5f5d9' }
];

export const foods = [
  { slug: 'lahmacun', name: 'Lahmacun', icon: 'lahmacun' },
  { slug: 'adana-kebap', name: 'Adana Kebap', icon: 'kebap' },
  { slug: 'iskender', name: 'İskender', icon: 'kebap' },
  { slug: 'doner', name: 'Döner', icon: 'durum' },
  { slug: 'kasarli-pide', name: 'Kaşarlı Pide', icon: 'pide' },
  { slug: 'margarita-pizza', name: 'Margarita Pizza', icon: 'pizza' },
  { slug: 'karisik-pizza', name: 'Karışık Pizza', icon: 'pizza' },
  { slug: 'cheeseburger', name: 'Cheeseburger', icon: 'burger' },
  { slug: 'tavuk-kanat', name: 'Tavuk Kanat', icon: 'tavuk' },
  { slug: 'manti', name: 'Mantı', icon: 'manti' },
  { slug: 'kuru-fasulye', name: 'Kuru Fasulye', icon: 'tencere' },
  { slug: 'kunefe', name: 'Künefe', icon: 'tatli' },
  { slug: 'serpme-kahvalti', name: 'Serpme Kahvaltı', icon: 'kahvalti' },
  { slug: 'levrek', name: 'Levrek', icon: 'balik' },
  { slug: 'cig-kofte', name: 'Çiğ Köfte', icon: 'durum' },
  { slug: 'sezar-salata', name: 'Sezar Salata', icon: 'salata' }
];

export const menuTypes = [
  { slug: 'kampanyali', name: 'Kampanyalı menüler' },
  { slug: 'ogle-menusu', name: 'Öğle menüsü' },
  { slug: 'aile-menusu', name: 'Aile menüsü' },
  { slug: 'ogrenci-menusu', name: 'Öğrenci menüsü' },
  { slug: 'cocuk-menusu', name: 'Çocuk menüsü' },
  { slug: 'vejetaryen', name: 'Vejetaryen' }
];

export const cities = [
  { slug: 'istanbul', name: 'İstanbul', color: '#e8336d', districts: [
    { slug: 'kadikoy', name: 'Kadıköy' }, { slug: 'besiktas', name: 'Beşiktaş' },
    { slug: 'sisli', name: 'Şişli' }, { slug: 'uskudar', name: 'Üsküdar' }, { slug: 'atasehir', name: 'Ataşehir' }] },
  { slug: 'ankara', name: 'Ankara', color: '#ff8a1f', districts: [
    { slug: 'cankaya', name: 'Çankaya' }, { slug: 'kecioren', name: 'Keçiören' }] },
  { slug: 'izmir', name: 'İzmir', color: '#3e8fd8', districts: [
    { slug: 'karsiyaka', name: 'Karşıyaka' }, { slug: 'bornova', name: 'Bornova' }, { slug: 'konak', name: 'Konak' }] },
  { slug: 'bursa', name: 'Bursa', color: '#4f8a2b', districts: [{ slug: 'nilufer', name: 'Nilüfer' }] },
  { slug: 'antalya', name: 'Antalya', color: '#7b2d6e', districts: [{ slug: 'muratpasa', name: 'Muratpaşa' }] }
];

// Mutfaklara göre ürün şablonları: [ad, açıklama, fiyat, yiyecekSlug, ikon]
const catalog = {
  kebap: {
    'Kebaplar': [
      ['Adana Kebap', 'Zırhta çekilmiş acılı kıyma, lavaş, közlenmiş biber ve domates', 420, 'adana-kebap', 'kebap'],
      ['Urfa Kebap', 'Acısız zırh kıyma, sumaklı soğan ve közlenmiş sebze', 420, 'adana-kebap', 'kebap'],
      ['İskender', 'Yaprak döner, tereyağı, domates sosu ve yoğurt', 480, 'iskender', 'kebap'],
      ['Tavuk Şiş', 'Marine edilmiş tavuk göğsü, bulgur pilavı ile', 360, 'tavuk-kanat', 'tavuk']
    ],
    'Dürümler': [
      ['Adana Dürüm', 'Lavaşa sarılı Adana, soğan ve maydanoz', 300, 'adana-kebap', 'durum'],
      ['Et Döner Dürüm', 'Yaprak et döner, domates, turşu', 280, 'doner', 'durum'],
      ['Tavuk Döner Dürüm', 'Tavuk döner, patates, özel sos', 210, 'doner', 'durum']
    ],
    'Tatlılar': [['Künefe', 'Hatay peyniri ile sıcak servis', 190, 'kunefe', 'tatli']],
    'İçecekler': [['Ayran', 'Yayık ayranı, 300 ml', 40, '', 'icecek'], ['Şalgam', 'Acılı, 330 ml', 45, '', 'icecek']]
  },
  'pide-lahmacun': {
    'Lahmacun': [
      ['Lahmacun', 'İnce hamur, el kıyması iç, limon ve yeşillik ile', 110, 'lahmacun', 'lahmacun'],
      ['Acılı Lahmacun', 'Antep usulü acılı iç', 120, 'lahmacun', 'lahmacun']
    ],
    'Pideler': [
      ['Kaşarlı Pide', 'Bol kaşar, tereyağı', 230, 'kasarli-pide', 'pide'],
      ['Kıymalı Pide', 'Kıyma, soğan, biber', 250, 'kasarli-pide', 'pide'],
      ['Kuşbaşılı Kaşarlı Pide', 'Dana kuşbaşı ve kaşar', 320, 'kasarli-pide', 'pide']
    ],
    'İçecekler': [['Ayran', 'Yayık ayranı, 300 ml', 40, '', 'icecek'], ['Kola', '330 ml kutu', 50, '', 'icecek']]
  },
  pizza: {
    'Pizzalar': [
      ['Margarita', 'Domates sosu, mozzarella, fesleğen', 290, 'margarita-pizza', 'pizza'],
      ['Karışık', 'Sucuk, salam, mantar, biber, zeytin', 360, 'karisik-pizza', 'pizza'],
      ['Dört Peynirli', 'Mozzarella, cheddar, parmesan, rokfor', 380, 'karisik-pizza', 'pizza'],
      ['Sebzeli', 'Mantar, biber, mısır, zeytin, domates', 320, 'margarita-pizza', 'pizza']
    ],
    'Yan Ürünler': [
      ['Sarımsaklı Ekmek', 'Fırından, tereyağlı', 90, '', 'pide'],
      ['Tavuk Kanat (6 adet)', 'Barbekü soslu', 180, 'tavuk-kanat', 'tavuk']
    ],
    'İçecekler': [['Kola', '1 L', 70, '', 'icecek'], ['Limonata', 'Ev yapımı, 330 ml', 60, '', 'icecek']]
  },
  burger: {
    'Burgerler': [
      ['Klasik Burger', '150 g dana köfte, marul, domates, turşu', 290, 'cheeseburger', 'burger'],
      ['Cheeseburger', '150 g köfte, çift cheddar, karamelize soğan', 320, 'cheeseburger', 'burger'],
      ['Tavuk Burger', 'Çıtır tavuk, coleslaw, ranch sos', 260, 'cheeseburger', 'burger']
    ],
    'Atıştırmalıklar': [
      ['Patates Kızartması', 'Baharatlı, büyük boy', 90, '', 'menu'],
      ['Tavuk Kanat (8 adet)', 'Acı soslu', 210, 'tavuk-kanat', 'tavuk']
    ],
    'İçecekler': [['Kola', '330 ml kutu', 50, '', 'icecek'], ['Ayran', '300 ml', 40, '', 'icecek']]
  },
  'ev-yemekleri': {
    'Günün Yemekleri': [
      ['Kuru Fasulye', 'Tereyağlı, pilav ile', 210, 'kuru-fasulye', 'tencere'],
      ['İzmir Köfte', 'Fırında patates ve biber ile', 260, '', 'tencere'],
      ['Karnıyarık', 'Kıymalı patlıcan, pilav ile', 250, '', 'tencere']
    ],
    'Mantı & Hamur İşi': [
      ['Kayseri Mantısı', 'Yoğurt, tereyağlı biber sos', 240, 'manti', 'manti'],
      ['Su Böreği', 'Peynirli, 1 porsiyon', 150, '', 'pide']
    ],
    'Çorbalar': [['Mercimek Çorbası', 'Limon ve kıtır ekmek ile', 90, '', 'tencere']],
    'Tatlılar': [['Sütlaç', 'Fırın sütlaç', 110, '', 'tatli']]
  },
  'cig-kofte': {
    'Çiğ Köfte': [
      ['Çiğ Köfte Dürüm', 'Lavaş, marul, nar ekşisi', 110, 'cig-kofte', 'durum'],
      ['Çiğ Köfte Porsiyon (500 g)', 'Yeşillik ve 6 lavaş ile', 230, 'cig-kofte', 'durum'],
      ['Çiğ Köfte Porsiyon (1 kg)', 'Yeşillik ve 12 lavaş ile', 420, 'cig-kofte', 'durum']
    ],
    'İçecekler': [['Ayran', '300 ml', 35, '', 'icecek'], ['Şalgam', '330 ml', 40, '', 'icecek']]
  },
  'deniz-urunleri': {
    'Balıklar': [
      ['Izgara Levrek', 'Roka salatası ve köz biber ile', 520, 'levrek', 'balik'],
      ['Balık Ekmek', 'Uskumru, soğan, marul', 220, '', 'balik'],
      ['Kalamar Tava', 'Tarator sos ile', 380, '', 'balik']
    ],
    'Salatalar': [['Çoban Salata', 'Domates, salatalık, biber, soğan', 120, '', 'salata']],
    'İçecekler': [['Limonata', '330 ml', 60, '', 'icecek']]
  },
  kahvalti: {
    'Kahvaltı': [
      ['Serpme Kahvaltı (2 kişilik)', 'Peynir çeşitleri, zeytin, reçel, bal-kaymak, sucuklu yumurta', 690, 'serpme-kahvalti', 'kahvalti'],
      ['Menemen', 'Domates, biber, yumurta', 180, '', 'kahvalti'],
      ['Sucuklu Yumurta', 'Sahanda', 200, '', 'kahvalti']
    ],
    'Sıcaklar': [['Sigara Böreği (6 adet)', 'Peynirli', 140, '', 'pide']],
    'İçecekler': [['Demlik Çay', '2 kişilik', 90, '', 'kahve'], ['Türk Kahvesi', 'Lokum ile', 80, '', 'kahve']]
  },
  tatli: {
    'Tatlılar': [
      ['Künefe', 'Antep fıstıklı', 210, 'kunefe', 'tatli'],
      ['Fıstıklı Baklava (1 porsiyon)', '4 dilim', 260, '', 'tatli'],
      ['Kazandibi', 'Tarçınlı', 130, '', 'tatli']
    ],
    'İçecekler': [['Türk Kahvesi', 'Lokum ile', 80, '', 'kahve'], ['Çay', 'İnce belli bardak', 25, '', 'kahve']]
  },
  saglikli: {
    'Salatalar': [
      ['Sezar Salata', 'Izgara tavuk, parmesan, kruton', 260, 'sezar-salata', 'salata'],
      ['Kinoalı Bowl', 'Kinoa, avokado, nohut, nar', 280, '', 'salata'],
      ['Ton Balıklı Salata', 'Mısır, zeytin, yeşillik', 270, '', 'salata']
    ],
    'Wrap': [['Tavuklu Wrap', 'Tam buğday lavaş, yoğurtlu sos', 230, '', 'durum']],
    'İçecekler': [['Detoks Smoothie', 'Ispanak, elma, zencefil', 120, '', 'icecek']]
  }
};

// Mutfağa göre menü (kombo) şablonları: [ad, içerik, fiyat, eskiFiyat, menüTürleri]
const combos = {
  kebap: [['Adana Menü', 'Adana kebap + ayran + künefe', 590, 680, ['kampanyali', 'ogle-menusu']], ['Aile Menüsü (4 kişilik)', '2 Adana, 2 Tavuk şiş, 4 ayran, salata', 1490, 1720, ['aile-menusu', 'kampanyali']]],
  'pide-lahmacun': [['3 Lahmacun + Ayran', 'Öğle saatlerine özel', 330, 370, ['ogle-menusu', 'ogrenci-menusu']], ['Pide Ziyafeti', '2 kaşarlı + 1 kıymalı pide + 3 ayran', 790, 870, ['aile-menusu']]],
  pizza: [['2 Orta Pizza + 1 L Kola', 'İstediğin iki pizza', 640, 720, ['kampanyali', 'aile-menusu']], ['Öğrenci Menü', 'Küçük margarita + kutu kola', 220, 260, ['ogrenci-menusu', 'vejetaryen']]],
  burger: [['Burger Menü', 'Klasik burger + patates + içecek', 360, 420, ['kampanyali', 'ogle-menusu']], ['Çocuk Menüsü', 'Mini burger + patates + meyve suyu + oyuncak', 220, null, ['cocuk-menusu']]],
  'ev-yemekleri': [['Öğle Tabldot', 'Çorba + ana yemek + pilav + tatlı', 290, 340, ['ogle-menusu', 'kampanyali']], ['Öğrenci Tabağı', 'Kuru fasulye + pilav + ayran', 220, null, ['ogrenci-menusu']]],
  'cig-kofte': [['Dürüm Menü', '2 dürüm + ayran', 230, 255, ['ogrenci-menusu', 'vejetaryen']], ['Aile Boyu Paket', '1 kg çiğ köfte + 4 içecek + yeşillik', 540, 600, ['aile-menusu', 'vejetaryen']]],
  'deniz-urunleri': [['Balık Menü', 'Levrek + salata + tatlı', 640, 720, ['kampanyali']]],
  kahvalti: [['Hafta Sonu Kahvaltı Paketi', '4 kişilik serpme + demlik çay', 1290, 1450, ['aile-menusu', 'kampanyali']]],
  tatli: [['Tatlı Tabağı', 'Künefe + baklava + 2 çay', 480, 540, ['kampanyali']]],
  saglikli: [['Fit Öğle Menüsü', 'Bowl + smoothie', 360, 400, ['ogle-menusu', 'vejetaryen']]]
};

export const chains = [
  { slug: 'burger-atolyesi', name: 'Burger Atölyesi', icon: 'burger', color: '#1f1f1f' },
  { slug: 'lahmacun-sarayi', name: 'Lahmacun Sarayı', icon: 'lahmacun', color: '#d9822b' }
];

const v = (slug, name, city, district, cuisine, extra) => ({ slug, name, city, district, cuisine, ...extra });

const raw = [
  v('kebapci-ustam', 'Kebapçı Ustam', 'istanbul', 'kadikoy', 'kebap', { cats: ['kebap'], rating: 4.8, reviews: 1240, eta: [30, 45], min: 200, fee: 0, color: '#c4452c', price: 1, featured: true, since: 2009 }),
  v('lahmacun-sarayi-altunizade', 'Lahmacun Sarayı Altunizade', 'istanbul', 'uskudar', 'pide-lahmacun', { chain: 'lahmacun-sarayi', cats: ['pide-lahmacun'], rating: 4.7, reviews: 860, eta: [25, 40], min: 150, fee: 0, color: '#d9822b', price: 0.95, featured: true, since: 2001 }),
  v('napoli-firini', 'Napoli Fırını', 'istanbul', 'besiktas', 'pizza', { cats: ['pizza'], rating: 4.6, reviews: 540, eta: [35, 50], min: 250, fee: 25, color: '#2f7d3a', price: 1.1, featured: true, since: 2016 }),
  v('burger-atolyesi-nisantasi', 'Burger Atölyesi Nişantaşı', 'istanbul', 'sisli', 'burger', { chain: 'burger-atolyesi', cats: ['burger'], rating: 4.5, reviews: 980, eta: [25, 35], min: 200, fee: 20, color: '#1f1f1f', price: 1.05, featured: true, since: 2018 }),
  v('anne-eli-ev-yemekleri', 'Anne Eli Ev Yemekleri', 'istanbul', 'atasehir', 'ev-yemekleri', { cats: ['ev-yemekleri'], rating: 4.9, reviews: 410, eta: [30, 40], min: 180, fee: 0, color: '#b02a49', price: 1, featured: true, since: 2012 }),
  v('cigkofteci-ali-usta', 'Çiğköfteci Ali Usta', 'istanbul', 'kadikoy', 'cig-kofte', { cats: ['cig-kofte-durum', 'saglikli'], rating: 4.4, reviews: 690, eta: [20, 30], min: 120, fee: 0, color: '#8a3d1f', price: 1, since: 2014 }),
  v('moda-kahvalti-evi', 'Moda Kahvaltı Evi', 'istanbul', 'kadikoy', 'kahvalti', { cats: ['kahvalti', 'kahve'], rating: 4.7, reviews: 320, eta: [35, 50], min: 300, fee: 30, color: '#e0a21c', price: 1.1, since: 2015 }),
  v('bogaz-balik', 'Boğaz Balık', 'istanbul', 'besiktas', 'deniz-urunleri', { cats: ['deniz-urunleri'], rating: 4.6, reviews: 270, eta: [40, 55], min: 350, fee: 35, color: '#2c6eac', price: 1.15, since: 2010 }),
  v('burger-atolyesi-tunali', 'Burger Atölyesi Tunalı', 'ankara', 'cankaya', 'burger', { chain: 'burger-atolyesi', cats: ['burger'], rating: 4.5, reviews: 610, eta: [25, 40], min: 180, fee: 15, color: '#e8336d', price: 0.9, featured: true, since: 2017 }),
  v('etlik-pide-salonu', 'Etlik Pide Salonu', 'ankara', 'kecioren', 'pide-lahmacun', { cats: ['pide-lahmacun'], rating: 4.6, reviews: 450, eta: [30, 45], min: 150, fee: 0, color: '#c4452c', price: 0.85, since: 1998 }),
  v('kordon-kebap', 'Kordon Kebap', 'izmir', 'karsiyaka', 'kebap', { cats: ['kebap'], rating: 4.7, reviews: 730, eta: [30, 45], min: 200, fee: 0, color: '#8a3d1f', price: 0.95, featured: true, since: 2005 }),
  v('bornova-pizza-house', 'Bornova Pizza House', 'izmir', 'bornova', 'pizza', { cats: ['pizza'], rating: 4.3, reviews: 380, eta: [30, 45], min: 200, fee: 20, color: '#d9822b', price: 0.9, since: 2019 }),
  v('alsancak-fit-mutfak', 'Alsancak Fit Mutfak', 'izmir', 'konak', 'saglikli', { cats: ['saglikli'], rating: 4.6, reviews: 210, eta: [25, 35], min: 200, fee: 15, color: '#4f8a2b', price: 1, since: 2020 }),
  v('nilufer-kunefe-baklava', 'Nilüfer Künefe & Baklava', 'bursa', 'nilufer', 'tatli', { cats: ['tatli', 'kahve'], rating: 4.8, reviews: 520, eta: [25, 40], min: 150, fee: 0, color: '#7b2d6e', price: 1, featured: true, since: 2008 }),
  v('lara-ev-mutfagi', 'Lara Ev Mutfağı', 'antalya', 'muratpasa', 'ev-yemekleri', { cats: ['ev-yemekleri'], rating: 4.5, reviews: 190, eta: [30, 45], min: 160, fee: 10, color: '#b02a49', price: 0.9, since: 2013 }),
  v('konyaalti-balikcisi', 'Konyaaltı Balıkçısı', 'antalya', 'muratpasa', 'deniz-urunleri', { cats: ['deniz-urunleri'], rating: 4.4, reviews: 160, eta: [40, 55], min: 300, fee: 25, color: '#3e8fd8', price: 1, since: 2011 }),
  v('burger-atolyesi-moda', 'Burger Atölyesi Moda', 'istanbul', 'kadikoy', 'burger', { chain: 'burger-atolyesi', cats: ['burger'], rating: 4.6, reviews: 720, eta: [20, 35], min: 200, fee: 15, color: '#1f1f1f', price: 1.05, since: 2021 }),
  v('burger-atolyesi-bahariye', 'Burger Atölyesi Bahariye', 'istanbul', 'kadikoy', 'burger', { chain: 'burger-atolyesi', cats: ['burger'], rating: 4.4, reviews: 390, eta: [25, 40], min: 200, fee: 15, color: '#1f1f1f', price: 1.05, since: 2023 }),
  v('lahmacun-sarayi-atasehir', 'Lahmacun Sarayı Ataşehir', 'istanbul', 'atasehir', 'pide-lahmacun', { chain: 'lahmacun-sarayi', cats: ['pide-lahmacun'], rating: 4.6, reviews: 410, eta: [25, 40], min: 150, fee: 0, color: '#d9822b', price: 0.95, since: 2019 }),
  v('lahmacun-sarayi-kozyatagi', 'Lahmacun Sarayı Kozyatağı', 'istanbul', 'kadikoy', 'pide-lahmacun', { chain: 'lahmacun-sarayi', cats: ['pide-lahmacun'], rating: 4.5, reviews: 280, eta: [30, 45], min: 150, fee: 0, color: '#d9822b', price: 0.95, since: 2022 }),
];

const round5 = n => Math.round(n / 5) * 5;

export const venues = raw.map((r, vi) => {
  const city = cities.find(c => c.slug === r.city);
  const district = city.districts.find(d => d.slug === r.district);
  let pid = 0;
  const comboItems = (combos[r.cuisine] || []).map(([name, desc, price, old, menus]) => ({
    id: `${r.slug}-m${++pid}`, name, desc, price: round5(price * r.price), oldPrice: old ? round5(old * r.price) : null,
    foods: [], menus, icon: 'menu'
  }));
  const sections = [];
  if (comboItems.length) sections.push({ slug: 'menuler', name: 'Menüler', items: comboItems });
  for (const [sec, items] of Object.entries(catalog[r.cuisine])) {
    sections.push({
      slug: sec.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name: sec,
      items: items.map(([name, desc, price, food, icon]) => ({
        id: `${r.slug}-p${++pid}`, name, desc, price: round5(price * r.price), oldPrice: null,
        foods: food ? [food] : [], menus: [], icon
      }))
    });
  }
  const all = sections.flatMap(s => s.items);
  const foodSet = [...new Set(all.flatMap(i => i.foods))];
  const menuSet = [...new Set(all.flatMap(i => i.menus))];
  const cat = categories.find(c => c.slug === r.cats[0]);
  return {
    slug: r.slug,
    name: r.name,
    chain: r.chain || null,
    city: r.city, cityName: city.name,
    district: r.district, districtName: district.name,
    categories: r.cats,
    foods: foodSet,
    menus: menuSet,
    icon: cat.icon,
    color: r.color,
    rating: r.rating, reviews: r.reviews,
    eta: r.eta, minOrder: r.min, deliveryFee: r.fee,
    ownCourier: true,
    featured: !!r.featured,
    since: r.since,
    hours: vi % 3 === 0 ? '10:00 - 23:00' : vi % 3 === 1 ? '11:00 - 00:00' : '09:00 - 22:00',
    address: `${district.name} Merkez Mah. Örnek Sok. No: ${10 + vi * 3}, ${district.name} / ${city.name}`,
    phone: `0${vi % 2 ? '216' : '212'} 555 ${String(10 + vi).padStart(2, '0')} ${String(30 + vi).padStart(2, '0')}`,
    whatsapp: `90555000${String(1000 + vi).slice(-4)}`,
    payment: ['Kapıda nakit', 'Kapıda kredi kartı'],
    description: `${district.name}'de ${r.since} yılından beri hizmet veren ${r.name}, kendi kurye ekibiyle siparişlerinizi sıcak ve taze olarak kapınıza getirir.`,
    sections
  };
});

export const slides = [
  { title: 'Mahallendeki restoranlar, aracısız kapında', text: 'Kendi kuryesi olan mekanları keşfet, menüleri ve fiyatları gör, siparişini WhatsApp ile doğrudan restorana gönder.', cta: 'Mekanları keşfet', href: 'mekanlar/', bg: '#4a1942', accent: '#e8336d', art: 'logo' },
  { title: 'Lahmacun, pide, kebap: ustasından', text: 'Şehrinin en sevilen kebapçı ve pidecilerini tek listede karşılaştır.', cta: 'Kebapçılara bak', href: 'istanbul/kebap/', bg: '#c4452c', accent: '#ffd166', art: ['kebap', 'lahmacun', 'pide'] },
  { title: 'Öğle menüleri cebini yormasın', text: 'Restoranların öğle ve öğrenci menülerini tek tıkla filtrele.', cta: 'Öğle menüleri', href: 'istanbul/ogle-menusu/', bg: '#ff8a1f', accent: '#4a1942', art: ['burger', 'pizza', 'icecek'] }
];
