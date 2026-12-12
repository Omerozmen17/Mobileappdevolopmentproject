// uygulamada kullanılan renkler
const Colors = {
  primary: '#2E7D32',
  primaryLight: '#E8F5E9',
  background: '#F4F6F4',
  white: '#FFFFFF',
  text: '#333333',
  textLight: '#777777',
  border: '#DDDDDD',
  gray: '#9E9E9E',
};

// içerik kategorileri
export const Categories = {
  cok_zararli: { title: 'Dikkat Edilmeli', color: '#E53935' },
  zararli: { title: 'Dikkat Edilmeli', color: '#FB8C00' },
  notr: { title: 'Nötr', color: '#9E9E9E' },
  yararli: { title: 'Yararlı', color: '#43A047' },
};

export default Colors;

// besin miktarı seviyeleri 
export const Levels = {
  low: { title: 'Düşük', color: '#43A047' },
  medium: { title: 'Orta', color: '#FB8C00' },
  high: { title: 'Yüksek', color: '#E53935' },
};
