import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import IngredientItem from '../components/IngredientItem';
import Colors, { Categories, Levels } from '../constants/Colors';
import { countCategories, getIngredientById } from '../utils/analyze';
import { getAllergenById, getWarnings } from '../utils/allergy';
import { NUTRIENT_NAMES, getLevel } from '../utils/nutrition';
import { capitalize, formatDate, formatNumber } from '../utils/helpers';

const NUTRIENT_ORDER = ['sugars', 'salt', 'satFat', 'fat'];

export default function ProductScreen({ product, profile, onBack }) {
  const counts = countCategories(product.items);
  const warnings = getWarnings(product, profile);
  const foundAllergens = product.allergens || [];
  const nutrition = product.nutrition || null;
  const hasNutrition =
    nutrition !== null && NUTRIENT_ORDER.some((key) => nutrition[key] !== null && nutrition[key] !== undefined);
  const hasProfile = profile.allergens.length > 0 || profile.conditions.length > 0;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="chevron-back" size={24} color={Colors.primary} />
        <Text style={styles.backText}>Geri</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.productBox}>
          {product.image ? (
            <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
          ) : (
            <View style={styles.noImage}>
              <Ionicons name="image-outline" size={40} color={Colors.gray} />
            </View>
          )}
          <Text style={styles.name}>{product.name}</Text>
          {product.brand ? <Text style={styles.brand}>{product.brand}</Text> : null}
          <Text style={styles.small}>Barkod: {product.barcode}</Text>
          <Text style={styles.small}>Taranma: {formatDate(product.date)}</Text>
        </View>

        {/* Kişisel uyarılar */}
        <Text style={styles.sectionTitle}>Senin için uyarılar</Text>
        {warnings.map((warning, index) => {
          const isDanger = warning.severity === 'danger';
          const color = isDanger ? Categories.cok_zararli.color : Categories.zararli.color;
          return (
            <View
              key={index}
              style={[
                styles.warningBox,
                { borderColor: color, backgroundColor: isDanger ? '#FDECEA' : '#FFF4E5' },
              ]}
            >
              <Ionicons name="warning" size={22} color={color} />
              <View style={styles.warningTextBox}>
                <Text style={styles.warningTitle}>{warning.title}</Text>
                <Text style={styles.warningText}>{warning.text}</Text>
              </View>
            </View>
          );
        })}
        {warnings.length === 0 && (
          <View style={styles.okBox}>
            <Text style={styles.okText}>
              {hasProfile
                ? 'Profilindeki alerji ve sağlık durumları için bu üründe bir uyarı bulunmuyor.'
                : 'Alerjilerini ve sağlık durumunu Profilim sekmesinden seçersen burada sana özel uyarılar görürsün.'}
            </Text>
          </View>
        )}

        {/* Üründeki alerjenler */}
        {foundAllergens.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Bu üründeki alerjenler</Text>
            <View style={styles.chipRow}>
              {foundAllergens.map((found) => {
                const allergen = getAllergenById(found.id);
                if (!allergen) {
                  return null;
                }
                const isContains = found.level === 'contains';
                let suffix = '';
                if (found.level === 'traces') {
                  suffix = ' (iz)';
                } else if (found.level === 'maybe') {
                  suffix = ' (?)';
                }
                return (
                  <View
                    key={found.id}
                    style={[
                      styles.chip,
                      { backgroundColor: isContains ? Categories.cok_zararli.color : Categories.zararli.color },
                    ]}
                  >
                    <Text style={styles.chipText}>{allergen.name + suffix}</Text>
                  </View>
                );
              })}
            </View>
            <Text style={styles.hint}>
              (iz) = üretimde bulaşmış olabilir. (?) = aynı gruptan bir alerjen var, türü belirtilmemiş.
            </Text>
          </View>
        )}

        {/* Besin değerleri */}
        <Text style={styles.sectionTitle}>Besin değerleri (100 g)</Text>
        {hasNutrition ? (
          <View style={styles.nutritionBox}>
            {NUTRIENT_ORDER.map((key) => {
              const value = nutrition[key];
              if (value === null || value === undefined) {
                return null;
              }
              const level = getLevel(key, value);
              return (
                <View key={key} style={styles.nutritionRow}>
                  <Text style={styles.nutritionName}>{NUTRIENT_NAMES[key]}</Text>
                  <Text style={styles.nutritionValue}>{formatNumber(value)} g</Text>
                  <View style={[styles.levelBadge, { backgroundColor: Levels[level].color }]}>
                    <Text style={styles.levelText}>{Levels[level].title}</Text>
                  </View>
                </View>
              );
            })}
            {nutrition.energy !== null && nutrition.energy !== undefined && (
              <Text style={styles.energyText}>Enerji: {formatNumber(nutrition.energy)} kcal</Text>
            )}
            <Text style={styles.hint}>
              Düşük, orta, yüksek değerlendirmesi katı gıdalar için İngiltere Gıda Standartları
              Kurumu'nun sınırlarına göre yapılır.
            </Text>
          </View>
        ) : (
          <Text style={styles.hint}>Bu ürün için besin değeri bilgisi veritabanında yok.</Text>
        )}

        {/* Özet */}
        <Text style={styles.sectionTitle}>Özet ({product.items.length} içerik)</Text>
        <View style={styles.summaryRow}>
          {Object.keys(Categories).map((key) => (
            <View key={key} style={[styles.summaryBox, { borderTopColor: Categories[key].color }]}>
              <Text style={[styles.summaryCount, { color: Categories[key].color }]}>{counts[key]}</Text>
              <Text style={styles.summaryLabel}>{Categories[key].title}</Text>
            </View>
          ))}
        </View>

        {/* İçindekiler */}
        <Text style={styles.sectionTitle}>İçindekiler</Text>
        <Text style={styles.hint}>
          Etiketteki sırayla (en çok bulunandan en aza). Açıklama için dokunun.
        </Text>

        {product.items.map((item, index) => {
          const ingredient = getIngredientById(item.ingredientId);
          let info = ingredient
            ? ingredient.info
            : 'Bu içerik hakkında listemizde bir açıklama bulunmuyor.';
          if (item.extra) {
            info = info + '\n\n' + item.extra;
          }
          return (
            <IngredientItem
              key={index + '-' + item.text}
              title={capitalize(item.text)}
              subtitle={ingredient ? ingredient.name : null}
              category={item.category}
              info={info}
              percent={item.percent}
            />
          );
        })}

        <Text style={styles.disclaimer}>
          Bu bilgiler genel bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. Alerjiniz varsa her
          zaman ürün etiketini de kontrol edin.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  backText: {
    fontSize: 16,
    color: Colors.primary,
  },
  content: {
    padding: 16,
    paddingTop: 0,
  },
  productBox: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: 140,
    height: 140,
    marginBottom: 10,
  },
  noImage: {
    width: 140,
    height: 140,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  brand: {
    fontSize: 15,
    color: Colors.textLight,
    marginTop: 2,
  },
  small: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 20,
    marginBottom: 8,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  warningTextBox: {
    flex: 1,
    marginLeft: 10,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Colors.text,
  },
  warningText: {
    fontSize: 14,
    color: Colors.text,
    marginTop: 2,
  },
  okBox: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    padding: 12,
  },
  okText: {
    fontSize: 14,
    color: Colors.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    marginRight: 6,
    marginBottom: 6,
  },
  chipText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: 'bold',
  },
  nutritionBox: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 12,
  },
  nutritionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  nutritionName: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },
  nutritionValue: {
    fontSize: 15,
    color: Colors.text,
    marginRight: 10,
  },
  levelBadge: {
    width: 64,
    alignItems: 'center',
    paddingVertical: 3,
    borderRadius: 4,
  },
  levelText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  energyText: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryBox: {
    width: '23%',
    backgroundColor: Colors.white,
    borderRadius: 6,
    borderTopWidth: 4,
    paddingVertical: 10,
    alignItems: 'center',
  },
  summaryCount: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textLight,
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    color: Colors.textLight,
    marginTop: 6,
    marginBottom: 6,
  },
  disclaimer: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
    marginVertical: 16,
  },
});
