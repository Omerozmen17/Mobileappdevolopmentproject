export function capitalize(text) {
  if (!text) {
    return '';
  }
  // i harfini I değil İ yapmak için. toUpperCase ile I oluyor
  const first = text.charAt(0) === 'i' ? 'İ' : text.charAt(0).toUpperCase();
  return first + text.slice(1);
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

// 56.3 -> 56,3, 0.107 -> 0,11, 12.4 -> 12 yuvarlayıp türkçe formata uygun hale getirmek için
export function formatNumber(value) {
  let rounded;
  if (value >= 10) {
    rounded = Math.round(value);
  } else if (value >= 1) {
    rounded = Math.round(value * 10) / 10;
  } else {
    rounded = Math.round(value * 100) / 100;
  }
  return String(rounded).replace('.', ',');
}
