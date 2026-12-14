
const BASE_URL = 'https://world.openfoodfacts.org/api/v2/product/';

const FIELDS =
  'product_name,product_name_tr,brands,image_front_small_url,ingredients,ingredients_text,ingredients_text_tr,ingredients_text_en,allergens_tags,traces_tags,nutriments';

export async function getProduct(barcode) {
  const response = await fetch(`${BASE_URL}${barcode}.json?fields=${FIELDS}`);

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error('Sunucu hatası: ' + response.status);
  }

  const data = await response.json();
  if (data.status !== 1) {
    return null;
  }
  return data.product;
}

export function getIngredientsText(product) {
  return (
    product.ingredients_text_tr ||
    product.ingredients_text_en ||
    product.ingredients_text ||
    ''
  );
}
