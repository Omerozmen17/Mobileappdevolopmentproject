import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors, { Categories } from '../constants/Colors';
import { formatNumber } from '../utils/helpers';

// hem içerikler listesinde hem de ürün detayında kullanılan satır. üstüne basınca açıklaması açılıp kapanıyor
// percent: Open Food Facts'in verdiği (çoğu zaman tahmini) yüzde
export default function IngredientItem({ title, subtitle, category, info, percent }) {
  const [expanded, setExpanded] = useState(false);
  const categoryInfo = Categories[category];
  const showPercent = percent !== undefined && percent !== null && percent > 0;

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: categoryInfo.color }]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <View style={styles.titleBox}>
          <Text style={styles.title}>{title}</Text>
          {showPercent && (
            <Text style={styles.percent}>Tahmini oran: %{formatNumber(percent)}</Text>
          )}
        </View>
        <View style={[styles.badge, { backgroundColor: categoryInfo.color }]}>
          <Text style={styles.badgeText}>{categoryInfo.title}</Text>
        </View>
      </View>

      {expanded && (
        <View style={styles.infoBox}>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <Text style={styles.info}>{info}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleBox: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    color: Colors.text,
  },
  percent: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoBox: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  info: {
    fontSize: 14,
    color: Colors.textLight,
    lineHeight: 20,
  },
});
