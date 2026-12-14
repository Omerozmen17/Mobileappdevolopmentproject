import { INGREDIENTS } from '../data/ingredients';
import { detectAllergens } from './allergy';
import { NUTRIENT_NAMES, getLevel, getNutrition } from './nutrition';
import { Levels } from '../constants/Colors';
import { formatNumber } from './helpers';

// Bazı içeriklerin rengi ürünün gerçek besin miktarına göre belirleniyor. örneğin tuz az ise nötr, çok ise uyarı rengi.
const NUTRIENT_FOR_INGREDIENT = {
  seker: 'sugars',
  glikoz_surubu: 'sugars',
  tuz: 'salt',
  palm_yagi: 'satFat',
};
const LEVEL_TO_CATEGORY = { low: 'notr', medium: 'zararli', high: 'cok_zararli' };

function simplify(text) {
  return text
    .replace(/İ/g, 'i')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/\s+/g, '');
}

// Etiketteki uzun içindekiler yazısını tek tek içeriklere ayırır
export function splitIngredients(text) {
  const cleanText = text
    .replace(/%\s*\d+([.,]\d+)?/g, '')
    .replace(/\d+([.,]\d+)?\s*%/g, '');

  const parts = cleanText.split(/[,;()\[\]]/);
  const result = [];

  parts.forEach((part) => {
    let item = part.replace(/[_*.]/g, ' ').replace(/\s+/g, ' ').trim();
    if (item.includes(':')) {
      item = item.split(':').pop().trim();
    }

    if (item.length > 1 && /[a-zçğıöşü]/i.test(item)) {
      result.push(item);
    }
  });

  return result;
}

function flattenIngredients(list, result) {
  list.forEach((ing) => {
    const text = ing.text || '';
    const percent = ing.percent !== undefined && ing.percent !== null ? ing.percent : ing.percent_estimate;
    // ingilizce arama kimliiği ekleme
    const id = (ing.id || '').replace(/^[a-z]{2}:/, '').replace(/-/g, ' ');

    if (text.trim() !== '') {
      result.push({
        text: text.trim(),
        searchText: text + ' ' + id,
        percent: percent !== undefined && percent !== null ? Number(percent) : null,
      });
    }
    if (ing.ingredients && ing.ingredients.length > 0) {
      flattenIngredients(ing.ingredients, result);
    }
  });
  return result;
}

function findIngredient(itemText) {
  const text = simplify(itemText);
  let found = null;
  let foundLength = 0;

  INGREDIENTS.forEach((ingredient) => {
    ingredient.keywords.forEach((keyword) => {
      const key = simplify(keyword);
      if (text.includes(key) && key.length > foundLength) {
        found = ingredient;
        foundLength = key.length;
      }
    });
    (ingredient.exact || []).forEach((word) => {
      if (text === simplify(word) && 100 > foundLength) {
        found = ingredient;
        foundLength = 100;
      }
    });
  });

  return found;
}

// Ürünü analiz eder: içerikler, alerjenler ve besin değerleri
export function analyzeProduct(product) {
  let rawItems = [];

  if (product.ingredients && product.ingredients.length > 0) {
    flattenIngredients(product.ingredients, rawItems);
  } else {
    const text = product.ingredients_text_tr || product.ingredients_text_en || product.ingredients_text || '';
    splitIngredients(text).forEach((item) => {
      rawItems.push({ text: item, searchText: item, percent: null });
    });
  }

  const nutrition = getNutrition(product);

  const items = rawItems.map((raw) => {
    const ingredient = findIngredient(raw.searchText);
    let category = ingredient ? ingredient.category : 'notr';
    let extra = '';

    // şeker, tuz gibi içeriklerde ürünün gerçek miktarı
    if (ingredient && NUTRIENT_FOR_INGREDIENT[ingredient.id]) {
      const nutrient = NUTRIENT_FOR_INGREDIENT[ingredient.id];
      const level = getLevel(nutrient, nutrition[nutrient]);
      if (level) {
        category = LEVEL_TO_CATEGORY[level];
        extra =
          "Bu üründe 100 g'da " + formatNumber(nutrition[nutrient]) + ' g ' +
          NUTRIENT_NAMES[nutrient].toLowerCase() + ' var (' + Levels[level].title.toLowerCase() + ').';
      }
    }

    return {
      text: raw.text,
      ingredientId: ingredient ? ingredient.id : null,
      category: category,
      percent: raw.percent,
      extra: extra,
    };
  });

  const allergens = detectAllergens(
    rawItems.map((raw) => raw.searchText),
    product.allergens_tags,
    product.traces_tags
  );

  return { items: items, allergens: allergens, nutrition: nutrition };
}

export function countCategories(items) {
  const counts = { cok_zararli: 0, zararli: 0, notr: 0, yararli: 0 };
  items.forEach((item) => {
    counts[item.category] = counts[item.category] + 1;
  });
  return counts;
}

export function getIngredientById(id) {
  return INGREDIENTS.find((item) => item.id === id);
}
