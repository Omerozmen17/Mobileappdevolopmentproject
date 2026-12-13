// Profilim ekranındaki sağlık durumları.
// nutrient: ürünün 100 gramındaki hangi besin değerine bakılacağı (sugars, salt, satFat)
// ingredientIds, allergenIds: içerik ya da alerjen listesindeki idler
// strictIngredientIds: miktar ne olursa olsun uyarı verilecek içerikler

export const CONDITIONS = [
  {
    id: 'diyabet',
    name: 'Diyabet (şeker hastalığı)',
    description: 'Şeker ve karbonhidrat oranı yüksek ürünler için uyarı.',
    nutrient: 'sugars',
    ingredientIds: ['seker', 'glikoz_surubu', 'bal', 'maltodekstrin', 'melas'],
    allergenIds: [],
    strictIngredientIds: [],
    message: 'Şeker oranı kan şekerini etkileyebilir.',
  },
  {
    id: 'tansiyon',
    name: 'Yüksek tansiyon',
    description: 'Tuz (sodyum) oranı yüksek ürünler için uyarı.',
    nutrient: 'salt',
    ingredientIds: ['tuz', 'msg', 'nitrit', 'polifosfat'],
    allergenIds: [],
    strictIngredientIds: [],
    message: 'Tuz tansiyonu yükseltebilir.',
  },
  {
    id: 'kolesterol',
    name: 'Yüksek kolesterol',
    description: 'Doymuş yağ ve trans yağ içeren ürünler için uyarı.',
    nutrient: 'satFat',
    ingredientIds: ['palm_yagi', 'tereyagi'],
    allergenIds: [],
    strictIngredientIds: ['trans_yag'],
    message: 'Doymuş yağ ve trans yağ kolesterolü yükseltebilir.',
  },
  {
    id: 'colyak',
    name: 'Çölyak hastalığı',
    description: 'Glüten içeren ürünler için uyarı.',
    nutrient: null,
    ingredientIds: ['gluten', 'un', 'tam_tahil'],
    allergenIds: ['gluten', 'bugday', 'arpa', 'cavdar'],
    strictIngredientIds: [],
    message: 'Bu ürün glüten içeriyor, çölyak hastaları tüketmemelidir.',
  },
  {
    id: 'laktoz',
    name: 'Laktoz intoleransı',
    description: 'Süt ve süt ürünleri içeren ürünler için uyarı.',
    nutrient: null,
    ingredientIds: ['sut'],
    allergenIds: ['sut', 'laktoz', 'peynir_alti'],
    strictIngredientIds: [],
    message: 'Bu ürün laktoz içerebilir.',
  },
  {
    id: 'pku',
    name: 'Fenilketonüri (PKU)',
    description: 'Aspartam içeren ürünler için uyarı.',
    nutrient: null,
    ingredientIds: ['aspartam'],
    allergenIds: [],
    strictIngredientIds: [],
    message: 'Aspartam fenilalanin içerir, PKU hastaları tüketmemelidir.',
  },
];
