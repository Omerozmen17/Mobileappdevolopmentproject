import { ALLERGENS, getAllergenById } from '../data/allergens';
import { CONDITIONS } from '../data/conditions';
import { NUTRIENT_NAMES, getLevel } from './nutrition';
import { Levels } from '../constants/Colors';
import { formatNumber } from './helpers';

export { getAllergenById };

// büyük,küçük harf ve ı/i farkı için
function prepare(text) {
  return text.replace(/İ/g, 'i').toLowerCase().replace(/ı/g, 'i');
}

function padText(text) {
  return ' ' + prepare(text).replace(/\s+/g, ' ').trim() + ' ';
}

function hasWord(paddedText, keyword) {
  return paddedText.includes(' ' + prepare(keyword));
}

// level: contains (içeriyor), maybe (aynı gruptan bir şey var, türü belli değil), traces(iz miktarda)
export function detectAllergens(searchTexts, allergenTags, traceTags) {
  const texts = searchTexts.map(padText);
  const tags = allergenTags || [];
  const traces = traceTags || [];
  const foundByKeyword = {};
  const matchedGroups = [];

  // 1. tur: içerik isimlerinde anahtar kelime ara
  ALLERGENS.forEach((allergen) => {
    const found = texts.some((text) => {
      const excluded = (allergen.not || []).some((word) => hasWord(text, word));
      if (excluded) {
        return false;
      }
      return allergen.keywords.some((keyword) => hasWord(text, keyword));
    });
    if (found) {
      foundByKeyword[allergen.id] = true;
      if (allergen.groupTag) {
        matchedGroups.push(allergen.groupTag);
      }
    }
  });

  // 2. tur: Open Food Facts etiketlerine de bak
  const result = [];
  ALLERGENS.forEach((allergen) => {
    let level = null;
    if (foundByKeyword[allergen.id]) {
      level = 'contains';
    } else if (allergen.tag && tags.includes(allergen.tag)) {
      level = 'contains';
    } else if (
      allergen.groupTag &&
      tags.includes(allergen.groupTag) &&
      !matchedGroups.includes(allergen.groupTag)
    ) {
      level = 'maybe';
    } else if (
      (allergen.tag && traces.includes(allergen.tag)) ||
      (allergen.groupTag && traces.includes(allergen.groupTag))
    ) {
      level = 'traces';
    }
    if (level) {
      result.push({ id: allergen.id, level: level });
    }
  });

  return result;
}

// kullanıcının profiline göre bu ürün için uyarıları üretir
export function getWarnings(product, profile) {
  const warnings = [];
  if (!profile) {
    return warnings;
  }

  const myAllergens = profile.allergens || [];
  const myConditions = profile.conditions || [];
  const found = product.allergens || [];
  const items = product.items || [];
  const nutrition = product.nutrition || null;

  found.forEach((f) => {
    if (!myAllergens.includes(f.id)) {
      return;
    }
    const allergen = getAllergenById(f.id);
    if (!allergen) {
      return;
    }
    if (f.level === 'contains') {
      warnings.push({
        severity: 'danger',
        title: allergen.name + ' alerjisi',
        text: 'Bu ürün içeriyor.',
      });
    } else if (f.level === 'maybe') {
      warnings.push({
        severity: 'warning',
        title: allergen.name + ' alerjisi',
        text: 'Ürün aynı gruptan bir alerjen içeriyor, türü belirtilmemiş olabilir.',
      });
    } else {
      warnings.push({
        severity: 'warning',
        title: allergen.name + ' alerjisi',
        text: 'Üretim sırasında bulaşmış olabilir (iz miktarda içerebilir).',
      });
    }
  });

  myConditions.forEach((conditionId) => {
    const condition = CONDITIONS.find((c) => c.id === conditionId);
    if (!condition) {
      return;
    }

    let severity = null;
    let detail = '';
    const value = condition.nutrient && nutrition ? nutrition[condition.nutrient] : null;

    if (value !== null && value !== undefined) {    
      const level = getLevel(condition.nutrient, value);
      if (level !== 'low') {
        severity = level === 'high' ? 'danger' : 'warning';
        detail =
          "Bu üründe 100 g'da " + formatNumber(value) + ' g ' +
          NUTRIENT_NAMES[condition.nutrient].toLowerCase() + ' var (' +
          Levels[level].title.toLowerCase() + ').';
      }
    } else {
      const hasIngredient = items.some((item) => condition.ingredientIds.includes(item.ingredientId));
      const hasAllergen = found.some(
        (f) => f.level === 'contains' && condition.allergenIds.includes(f.id)
      );
      if (hasIngredient || hasAllergen) {
        severity = condition.nutrient ? 'warning' : 'danger';
        detail = 'Bu ürünün içeriğinde ilgili madde bulunuyor.';
      }
    }
    if (!severity) {
      const strict = items.some((item) => condition.strictIngredientIds.includes(item.ingredientId));
      if (strict) {
        severity = 'danger';
        detail = 'Bu ürünün içeriğinde ilgili madde bulunuyor.';
      }
    }

    if (severity) {
      warnings.push({
        severity: severity,
        title: condition.name,
        text: condition.message + ' ' + detail,
      });
    }
  });

  return warnings;
}
