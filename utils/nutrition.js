// 100 gram için düşük / yüksek sınırları: [düşük sınırı, yüksek sınırı]
const LIMITS = {
  fat: [3, 17.5],
  satFat: [1.5, 5],
  sugars: [5, 22.5],
  salt: [0.3, 1.5],
};

export const NUTRIENT_NAMES = {
  sugars: 'Şeker',
  salt: 'Tuz',
  satFat: 'Doymuş yağ',
  fat: 'Yağ',
};

// open Food Facts bazen sayıyı yazı olarak da gönderiyor o yüzden Number() kullandım
function readNumber(nutriments, keys) {
  for (let i = 0; i < keys.length; i++) {
    const value = nutriments[keys[i]];
    if (value !== undefined && value !== null && value !== '' && !isNaN(Number(value))) {
      return Number(value);
    }
  }
  return null;
}

export function getNutrition(product) {
  const n = product.nutriments || {};
  return {
    energy: readNumber(n, ['energy-kcal_100g']),
    fat: readNumber(n, ['fat_100g']),
    satFat: readNumber(n, ['saturated-fat_100g', 'saturated_fat_100g']),
    sugars: readNumber(n, ['sugars_100g']),
    salt: readNumber(n, ['salt_100g']),
  };
}

// null (değer yoksa)
export function getLevel(nutrient, value) {
  if (value === null || value === undefined || !LIMITS[nutrient]) {
    return null;
  }
  const limits = LIMITS[nutrient];
  if (value <= limits[0]) {
    return 'low';
  }
  if (value > limits[1]) {
    return 'high';
  }
  return 'medium';
}
