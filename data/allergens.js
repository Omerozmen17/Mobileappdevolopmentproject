// Alerjen listesi. Profilim ekranında seçiliyor, taranan üründe uyarı olarak çıkıyor.
// keywords, içerik adında aranan kelimeler
//   kelimenin başı aranır: "süt" yazarsak "sütlü" ve "süt tozu" da bulunur.
//  sonuna boşluk koyarsak tam kelime aranır: "bal " yazarsak "balık" bulunmaz.
// tag ve groupTag: Open Food Facts'in kendi alerjen etiketi (milk gibi)

export const ALLERGENS = [
  // süt ve Yumurta
  { id: 'sut', name: 'Süt (inek sütü)', group: 'Süt ve Yumurta', keywords: ['süt', 'milk', 'krema', 'cream', 'tereyağı', 'butter', 'yoğurt', 'yogurt', 'peynir', 'cheese', 'kefir', 'whey', 'peynir altı', 'kazein', 'casein', 'laktoz', 'lactose', 'lait', 'fromage'], tag: 'en:milk', not: ['hindistan', 'coconut', 'badem', 'almond', 'soya', 'soy ', 'yulaf', 'oat', 'pirinç', 'rice', 'kakao', 'cocoa', 'peanut', 'fındık', 'hazelnut', 'shea'] },
  { id: 'yumurta', name: 'Yumurta', group: 'Süt ve Yumurta', keywords: ['yumurta', 'egg ', 'eggs', 'albumin', 'ovalbumin', 'lizozim', 'lysozyme', 'oeuf'], tag: 'en:eggs' },
  { id: 'kazein', name: 'Kazein', group: 'Süt ve Yumurta', keywords: ['kazein', 'casein'], groupTag: 'en:milk' },
  { id: 'peynir_alti', name: 'Peynir altı suyu (whey)', group: 'Süt ve Yumurta', keywords: ['peynir altı', 'whey', 'laktoglobulin'], groupTag: 'en:milk' },
  { id: 'laktoz', name: 'Laktoz', group: 'Süt ve Yumurta', keywords: ['laktoz', 'lactose'], groupTag: 'en:milk' },
  { id: 'keci_sutu', name: 'Keçi ve koyun sütü', group: 'Süt ve Yumurta', keywords: ['keçi sütü', 'keçi peyniri', 'goat milk', 'goat cheese', 'koyun sütü', 'koyun peyniri', 'sheep milk'] },

  // tahıllar
  { id: 'gluten', name: 'Glüten', group: 'Tahıllar', keywords: ['glüten', 'gluten', 'buğday', 'wheat', 'arpa', 'barley', 'çavdar', 'rye', 'irmik', 'semolina', 'bulgur', 'kuskus', 'couscous', 'spelt', 'malt ', 'triticale', 'blé', 'seigle', 'orge'], tag: 'en:gluten' },
  { id: 'bugday', name: 'Buğday', group: 'Tahıllar', keywords: ['buğday', 'wheat', 'irmik', 'semolina', 'bulgur', 'kuskus', 'couscous', 'spelt', 'blé'], groupTag: 'en:gluten' },
  { id: 'arpa', name: 'Arpa', group: 'Tahıllar', keywords: ['arpa', 'barley', 'malt ', 'orge'], groupTag: 'en:gluten' },
  { id: 'cavdar', name: 'Çavdar', group: 'Tahıllar', keywords: ['çavdar', 'rye', 'seigle'], groupTag: 'en:gluten' },
  { id: 'yulaf', name: 'Yulaf', group: 'Tahıllar', keywords: ['yulaf', 'oat ', 'oats', 'avoine'], groupTag: 'en:gluten' },
  { id: 'misir', name: 'Mısır', group: 'Tahıllar', keywords: ['mısır', 'corn', 'maize', 'maïs'] },
  { id: 'pirinc', name: 'Pirinç', group: 'Tahıllar', keywords: ['pirinç', 'rice', 'riz'] },
  { id: 'karabugday', name: 'Karabuğday', group: 'Tahıllar', keywords: ['karabuğday', 'buckwheat', 'sarrasin'] },
  { id: 'kinoa', name: 'Kinoa', group: 'Tahıllar', keywords: ['kinoa', 'quinoa'] },
  { id: 'dari', name: 'Darı ve sorgum', group: 'Tahıllar', keywords: ['darı', 'millet', 'sorghum', 'sorgum'] },

  //  Kuruyemişler 
  { id: 'findik', name: 'Fındık', group: 'Kuruyemişler', keywords: ['fındık', 'hazelnut', 'noisette', 'gianduja'], groupTag: 'en:nuts' },
  { id: 'badem', name: 'Badem', group: 'Kuruyemişler', keywords: ['badem', 'almond', 'amande', 'marzipan', 'amaretto'], groupTag: 'en:nuts' },
  { id: 'ceviz', name: 'Ceviz', group: 'Kuruyemişler', keywords: ['ceviz', 'walnut', 'noix'], groupTag: 'en:nuts', not: ['hindistan', 'coconut', 'muskat', 'nutmeg', 'coco', 'muscade', 'cajou', 'pecan', 'macadamia'] },
  { id: 'antep', name: 'Antep fıstığı', group: 'Kuruyemişler', keywords: ['antep fıstığı', 'pistachio', 'pistache', 'yeşil fıstık'], groupTag: 'en:nuts' },
  { id: 'kaju', name: 'Kaju', group: 'Kuruyemişler', keywords: ['kaju', 'cashew', 'cajou'], groupTag: 'en:nuts' },
  { id: 'kestane', name: 'Kestane', group: 'Kuruyemişler', keywords: ['kestane', 'chestnut', 'châtaigne', 'marron'] },
  { id: 'pekan', name: 'Pekan cevizi', group: 'Kuruyemişler', keywords: ['pekan', 'pecan'], groupTag: 'en:nuts' },
  { id: 'macadamia', name: 'Macadamia', group: 'Kuruyemişler', keywords: ['macadamia', 'makadamya'], groupTag: 'en:nuts' },
  { id: 'brezilya', name: 'Brezilya cevizi', group: 'Kuruyemişler', keywords: ['brezilya cevizi', 'brazil nut'], groupTag: 'en:nuts' },
  { id: 'cam_fistigi', name: 'Çam fıstığı', group: 'Kuruyemişler', keywords: ['çam fıstığı', 'pine nut', 'pignon'] },
  { id: 'hindistan_cevizi', name: 'Hindistan cevizi', group: 'Kuruyemişler', keywords: ['hindistan cevizi', 'coconut', 'coco ', 'noix de coco'] },
  { id: 'yer_fistigi', name: 'Yer fıstığı', group: 'Kuruyemişler', keywords: ['yer fıstığı', 'peanut', 'arachide', 'fıstık ezmesi', 'groundnut'], tag: 'en:peanuts' },

  // Tohumlar 
  { id: 'susam', name: 'Susam ve tahin', group: 'Tohumlar', keywords: ['susam', 'sesame', 'tahin', 'tahini', 'sésame'], tag: 'en:sesame-seeds' },
  { id: 'aycicegi_cekirdegi', name: 'Ayçiçeği çekirdeği', group: 'Tohumlar', keywords: ['ayçiçeği çekirdeği', 'ayçiçek çekirdeği', 'sunflower seed', 'graines de tournesol'] },
  { id: 'hashas', name: 'Haşhaş', group: 'Tohumlar', keywords: ['haşhaş', 'poppy', 'pavot'] },
  { id: 'keten', name: 'Keten tohumu', group: 'Tohumlar', keywords: ['keten', 'flax', 'linseed'] },
  { id: 'kabak_cekirdegi', name: 'Kabak çekirdeği', group: 'Tohumlar', keywords: ['kabak çekirdeği', 'pumpkin seed', 'graines de courge'] },
  { id: 'hardal', name: 'Hardal', group: 'Tohumlar', keywords: ['hardal', 'mustard', 'moutarde'], tag: 'en:mustard' },
  { id: 'chia', name: 'Chia tohumu', group: 'Tohumlar', keywords: ['chia'] },

  // baklagiller
  { id: 'soya', name: 'Soya', group: 'Baklagiller', keywords: ['soya', 'soy ', 'soja', 'soybean', 'edamame', 'tofu', 'miso', 'tempeh'], tag: 'en:soybeans' },
  { id: 'nohut', name: 'Nohut', group: 'Baklagiller', keywords: ['nohut', 'chickpea', 'humus', 'hummus', 'pois chiche'] },
  { id: 'mercimek', name: 'Mercimek', group: 'Baklagiller', keywords: ['mercimek', 'lentil', 'lentille'] },
  { id: 'fasulye', name: 'Fasulye', group: 'Baklagiller', keywords: ['fasulye', 'barbunya', 'kidney bean', 'white bean', 'black bean', 'haricot', 'pinto'] },
  { id: 'bezelye', name: 'Bezelye', group: 'Baklagiller', keywords: ['bezelye', 'pea ', 'peas', 'petits pois'] },
  { id: 'acibakla', name: 'Acı bakla (lupin)', group: 'Baklagiller', keywords: ['acı bakla', 'lupin', 'lupine', 'lüpen'], tag: 'en:lupin' },
  { id: 'bakla', name: 'Bakla', group: 'Baklagiller', keywords: ['bakla ', 'fava', 'broad bean', 'fève'] },

  // Deniz Ürünleri
  { id: 'balik', name: 'Balık (genel)', group: 'Deniz Ürünleri', keywords: ['balık', 'balığ', 'fish', 'poisson', 'hamsi', 'anchovy', 'ançüez', 'somon', 'salmon', 'ton ', 'tuna', 'morina', 'cod ', 'sardalya', 'sardine', 'uskumru', 'mackerel', 'levrek', 'çipura', 'alabalık', 'trout', 'surimi'], tag: 'en:fish', not: ['mürekkep'] },
  { id: 'ton', name: 'Ton balığı', group: 'Deniz Ürünleri', keywords: ['ton balığ', 'ton ', 'tuna', 'thon'], groupTag: 'en:fish' },
  { id: 'somon', name: 'Somon', group: 'Deniz Ürünleri', keywords: ['somon', 'salmon', 'saumon'], groupTag: 'en:fish' },
  { id: 'hamsi', name: 'Hamsi', group: 'Deniz Ürünleri', keywords: ['hamsi', 'anchovy', 'ançüez', 'anchois'], groupTag: 'en:fish' },
  { id: 'morina', name: 'Morina', group: 'Deniz Ürünleri', keywords: ['morina', 'cod ', 'cabillaud'], groupTag: 'en:fish' },
  { id: 'karides', name: 'Karides', group: 'Deniz Ürünleri', keywords: ['karides', 'shrimp', 'prawn', 'crevette'], groupTag: 'en:crustaceans' },
  { id: 'yengec', name: 'Yengeç', group: 'Deniz Ürünleri', keywords: ['yengeç', 'crab', 'crabe'], groupTag: 'en:crustaceans' },
  { id: 'istakoz', name: 'Istakoz', group: 'Deniz Ürünleri', keywords: ['ıstakoz', 'lobster', 'homard'], groupTag: 'en:crustaceans' },
  { id: 'kabuklular', name: 'Deniz kabukluları (genel)', group: 'Deniz Ürünleri', keywords: ['kabuklu deniz', 'crustacean', 'krill', 'langoustine', 'kerevit', 'crayfish'], tag: 'en:crustaceans' },
  { id: 'midye', name: 'Midye', group: 'Deniz Ürünleri', keywords: ['midye', 'mussel', 'moule'], groupTag: 'en:molluscs' },
  { id: 'istiridye', name: 'İstiridye', group: 'Deniz Ürünleri', keywords: ['istiridye', 'oyster', 'huître'], groupTag: 'en:molluscs' },
  { id: 'kalamar', name: 'Kalamar ve mürekkep balığı', group: 'Deniz Ürünleri', keywords: ['kalamar', 'squid', 'calamar', 'mürekkep balığ', 'sübye', 'cuttlefish', 'seiche'], groupTag: 'en:molluscs' },
  { id: 'ahtapot', name: 'Ahtapot', group: 'Deniz Ürünleri', keywords: ['ahtapot', 'octopus', 'poulpe'], groupTag: 'en:molluscs' },
  { id: 'yumusakcalar', name: 'Yumuşakçalar (genel)', group: 'Deniz Ürünleri', keywords: ['yumuşakça', 'mollusc', 'mollusk', 'salyangoz', 'snail', 'escargot'], tag: 'en:molluscs' },

  //  Et ve Hayvansal Ürünler
  { id: 'tavuk', name: 'Tavuk eti', group: 'Et ve Hayvansal', keywords: ['tavuk', 'chicken', 'poulet'] },
  { id: 'hindi', name: 'Hindi eti', group: 'Et ve Hayvansal', keywords: ['hindi eti', 'hindi ', 'turkey meat', 'dinde'] },
  { id: 'sigir', name: 'Sığır / dana eti', group: 'Et ve Hayvansal', keywords: ['sığır', 'dana', 'beef', 'boeuf', 'bœuf'] },
  { id: 'kuzu', name: 'Kuzu / koyun eti', group: 'Et ve Hayvansal', keywords: ['kuzu', 'lamb', 'agneau', 'koyun eti', 'mutton'] },
  { id: 'domuz', name: 'Domuz eti', group: 'Et ve Hayvansal', keywords: ['domuz', 'pork', 'porc', 'bacon', 'jambon', 'lard'] },
  { id: 'jelatin', name: 'Jelatin', group: 'Et ve Hayvansal', keywords: ['jelatin', 'gelatin', 'gélatine', 'kolajen', 'collagen'] },
  { id: 'bal', name: 'Bal', group: 'Et ve Hayvansal', keywords: ['bal ', 'honey', 'miel'] },
  { id: 'ari_urunleri', name: 'Arı ürünleri (polen, propolis)', group: 'Et ve Hayvansal', keywords: ['polen', 'pollen', 'propolis', 'arı sütü', 'royal jelly', 'gelée royale'] },

  //  Meyveler 
  { id: 'cilek', name: 'Çilek', group: 'Meyveler', keywords: ['çilek', 'çileğ', 'strawberry', 'fraise'] },
  { id: 'kivi', name: 'Kivi', group: 'Meyveler', keywords: ['kivi', 'kiwi'] },
  { id: 'muz', name: 'Muz', group: 'Meyveler', keywords: ['muz', 'banana', 'banane'] },
  { id: 'elma', name: 'Elma', group: 'Meyveler', keywords: ['elma', 'apple'] },
  { id: 'seftali', name: 'Şeftali', group: 'Meyveler', keywords: ['şeftali', 'peach', 'pêche'] },
  { id: 'kayisi', name: 'Kayısı', group: 'Meyveler', keywords: ['kayısı', 'apricot', 'abricot'] },
  { id: 'kiraz', name: 'Kiraz ve vişne', group: 'Meyveler', keywords: ['kiraz', 'vişne', 'cherry', 'cerise'] },
  { id: 'erik', name: 'Erik', group: 'Meyveler', keywords: ['erik ', 'plum', 'prune'] },
  { id: 'armut', name: 'Armut', group: 'Meyveler', keywords: ['armut', 'pear ', 'pears', 'poire'] },
  { id: 'turuncgil', name: 'Turunçgiller (portakal, limon, mandalina)', group: 'Meyveler', keywords: ['portakal', 'mandalina', 'limon', 'greyfurt', 'turunç', 'bergamot', 'orange', 'lemon', 'lime ', 'grapefruit', 'mandarin', 'citrus', 'narenciye', 'citron'], not: ['limon tuzu', 'citric', 'sitrik'] },
  { id: 'uzum', name: 'Üzüm', group: 'Meyveler', keywords: ['üzüm', 'grape', 'raisin', 'sultana'], not: ['grapefruit', 'greyfurt'] },
  { id: 'avokado', name: 'Avokado', group: 'Meyveler', keywords: ['avokado', 'avocado'] },
  { id: 'mango', name: 'Mango', group: 'Meyveler', keywords: ['mango'] },
  { id: 'ananas', name: 'Ananas', group: 'Meyveler', keywords: ['ananas', 'pineapple'] },
  { id: 'karpuz', name: 'Karpuz', group: 'Meyveler', keywords: ['karpuz', 'watermelon'] },
  { id: 'kavun', name: 'Kavun', group: 'Meyveler', keywords: ['kavun', 'melon', 'cantaloupe'] },
  { id: 'nar', name: 'Nar', group: 'Meyveler', keywords: ['nar ', 'pomegranate', 'grenade'] },
  { id: 'incir', name: 'İncir', group: 'Meyveler', keywords: ['incir', 'fig ', 'figs'] },
  { id: 'hurma', name: 'Hurma', group: 'Meyveler', keywords: ['hurma', 'date ', 'dates'] },
  { id: 'ahududu', name: 'Ahududu', group: 'Meyveler', keywords: ['ahududu', 'raspberry', 'framboise'] },
  { id: 'yaban_mersini', name: 'Yaban mersini', group: 'Meyveler', keywords: ['yaban mersini', 'blueberry', 'myrtille', 'bilberry'] },
  { id: 'bogurtlen', name: 'Böğürtlen', group: 'Meyveler', keywords: ['böğürtlen', 'blackberry', 'mûre'] },
  { id: 'papaya', name: 'Papaya', group: 'Meyveler', keywords: ['papaya'] },

  //  sebzeler
  { id: 'domates', name: 'Domates', group: 'Sebzeler', keywords: ['domates', 'tomato', 'tomate', 'ketçap', 'ketchup', 'salça'] },
  { id: 'kereviz', name: 'Kereviz', group: 'Sebzeler', keywords: ['kereviz', 'celery', 'céleri'], tag: 'en:celery' },
  { id: 'havuc', name: 'Havuç', group: 'Sebzeler', keywords: ['havuç', 'carrot', 'carotte'] },
  { id: 'patates', name: 'Patates', group: 'Sebzeler', keywords: ['patates', 'potato', 'pomme de terre'] },
  { id: 'sogan', name: 'Soğan', group: 'Sebzeler', keywords: ['soğan', 'onion', 'oignon'] },
  { id: 'sarimsak', name: 'Sarımsak', group: 'Sebzeler', keywords: ['sarımsak', 'garlic', 'ail '] },
  { id: 'biber', name: 'Biber (kırmızı, yeşil, acı)', group: 'Sebzeler', keywords: ['biber', 'pepper', 'piment', 'paprika', 'capsicum'], not: ['black', 'white', 'karabiber', 'beyaz biber', 'peppermint'] },
  { id: 'patlican', name: 'Patlıcan', group: 'Sebzeler', keywords: ['patlıcan', 'eggplant', 'aubergine'] },
  { id: 'ispanak', name: 'Ispanak', group: 'Sebzeler', keywords: ['ıspanak', 'spinach', 'épinard'] },
  { id: 'marul', name: 'Marul', group: 'Sebzeler', keywords: ['marul', 'lettuce', 'laitue'] },
  { id: 'brokoli', name: 'Brokoli', group: 'Sebzeler', keywords: ['brokoli', 'broccoli', 'brocoli'] },
  { id: 'mantar', name: 'Mantar', group: 'Sebzeler', keywords: ['mantar', 'mushroom', 'champignon'] },
  { id: 'kabak', name: 'Kabak', group: 'Sebzeler', keywords: ['kabak ', 'kabağ', 'zucchini', 'courgette', 'pumpkin', 'squash', 'potiron'], not: ['çekirdeği', 'çekirdek', 'seed'] },
  { id: 'salatalik', name: 'Salatalık ve turşu', group: 'Sebzeler', keywords: ['salatalık', 'cucumber', 'concombre', 'cornichon', 'turşu'] },
  { id: 'pancar', name: 'Pancar', group: 'Sebzeler', keywords: ['pancar', 'beet', 'betterave'], not: ['şeker', 'sugar', 'sucre'] },
  { id: 'lahana', name: 'Lahana', group: 'Sebzeler', keywords: ['lahana', 'cabbage'] },

  //  Baharat ve Aroma 
  { id: 'kisnis', name: 'Kişniş', group: 'Baharat ve Aroma', keywords: ['kişniş', 'coriander', 'cilantro', 'coriandre'] },
  { id: 'kimyon', name: 'Kimyon', group: 'Baharat ve Aroma', keywords: ['kimyon', 'cumin'] },
  { id: 'tarcin', name: 'Tarçın', group: 'Baharat ve Aroma', keywords: ['tarçın', 'cinnamon', 'cannelle'] },
  { id: 'vanilya', name: 'Vanilya', group: 'Baharat ve Aroma', keywords: ['vanilya', 'vanilla', 'vanille'] },
  { id: 'zencefil', name: 'Zencefil', group: 'Baharat ve Aroma', keywords: ['zencefil', 'ginger', 'gingembre'] },
  { id: 'safran', name: 'Safran', group: 'Baharat ve Aroma', keywords: ['safran', 'saffron'] },
  { id: 'karabiber', name: 'Karabiber', group: 'Baharat ve Aroma', keywords: ['karabiber', 'black pepper', 'poivre'] },
  { id: 'kakao', name: 'Kakao ve çikolata', group: 'Baharat ve Aroma', keywords: ['kakao', 'cocoa', 'cacao', 'çikolata', 'chocolate', 'chocolat'] },
  { id: 'kahve', name: 'Kahve', group: 'Baharat ve Aroma', keywords: ['kahve', 'coffee', 'café'] },
  { id: 'cay', name: 'Çay', group: 'Baharat ve Aroma', keywords: ['çay ', 'tea ', 'thé'] },
  { id: 'nane', name: 'Nane', group: 'Baharat ve Aroma', keywords: ['nane', 'mint', 'menthe', 'menthol'] },
  { id: 'maydanoz', name: 'Maydanoz', group: 'Baharat ve Aroma', keywords: ['maydanoz', 'parsley', 'persil'] },
  { id: 'anason', name: 'Anason', group: 'Baharat ve Aroma', keywords: ['anason', 'anise', 'aniseed'] },
  { id: 'rezene', name: 'Rezene', group: 'Baharat ve Aroma', keywords: ['rezene', 'fennel', 'fenouil'] },
  { id: 'kekik', name: 'Kekik ve oregano', group: 'Baharat ve Aroma', keywords: ['kekik', 'thyme', 'thym', 'oregano'] },
  { id: 'defne', name: 'Defne yaprağı', group: 'Baharat ve Aroma', keywords: ['defne', 'bay leaf', 'laurier'] },
  { id: 'muskat', name: 'Muskat (hindistan cevizi baharatı)', group: 'Baharat ve Aroma', keywords: ['muskat', 'nutmeg', 'muscade'] },
  { id: 'karanfil', name: 'Karanfil', group: 'Baharat ve Aroma', keywords: ['karanfil', 'clove', 'cloves', 'girofle'] },

  // Katkı Maddeleri ve Diğer 
  { id: 'sulfit', name: 'Sülfitler (E220-E228)', group: 'Katkı ve Diğer', keywords: ['sülfit', 'sulphite', 'sulfite', 'sülfür dioksit', 'sulphur dioxide', 'sulfur dioxide', 'e220', 'e221', 'e222', 'e223', 'e224', 'e225', 'e226', 'e227', 'e228'], tag: 'en:sulphur-dioxide-and-sulphites' },
  { id: 'karmin', name: 'Karmin (E120, böcek kökenli boya)', group: 'Katkı ve Diğer', keywords: ['karmin', 'carmine', 'cochineal', 'koşenil', 'e120'] },
  { id: 'tartrazin', name: 'Tartrazin (E102)', group: 'Katkı ve Diğer', keywords: ['tartrazin', 'tartrazine', 'e102'] },
  { id: 'msg', name: 'Glutamat (MSG, E621)', group: 'Katkı ve Diğer', keywords: ['glutamat', 'glutamate', 'e621'] },
  { id: 'benzoat', name: 'Benzoatlar (E210-E213)', group: 'Katkı ve Diğer', keywords: ['benzoat', 'benzoate', 'benzoic', 'benzoik', 'e210', 'e211', 'e212', 'e213'] },
  { id: 'aspartam', name: 'Aspartam (E951)', group: 'Katkı ve Diğer', keywords: ['aspartam', 'aspartame', 'e951'] },
  { id: 'nitrit', name: 'Nitrit (E249-E250)', group: 'Katkı ve Diğer', keywords: ['nitrit', 'nitrite', 'e249', 'e250'] },
  { id: 'maya', name: 'Maya', group: 'Katkı ve Diğer', keywords: ['maya', 'yeast', 'levure'] },
  { id: 'kafein', name: 'Kafein', group: 'Katkı ve Diğer', keywords: ['kafein', 'caffeine'] },
  { id: 'alkol', name: 'Alkol', group: 'Katkı ve Diğer', keywords: ['alkol', 'alcohol', 'etanol', 'ethanol', 'şarap', 'wine', 'beer', 'rum ', 'votka', 'vodka', 'likör', 'liqueur'] },
];

export function getAllergenById(id) {
  return ALLERGENS.find((item) => item.id === id);
}
