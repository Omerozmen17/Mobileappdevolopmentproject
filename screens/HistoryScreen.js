import { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors, { Categories } from '../constants/Colors';
import { countCategories } from '../utils/analyze';
import { getWarnings } from '../utils/allergy';
import { formatDate } from '../utils/helpers';

export default function HistoryScreen({ history, profile, onSelect, onDelete, onClear, onGoScan }) {
  // silme onayını alert ile değil ekranın kendi içinde sor
  const [confirmId, setConfirmId] = useState(null);
  const [confirmAll, setConfirmAll] = useState(false); 

  const deleteOne = (id) => {
    onDelete(id);
    setConfirmId(null);
  };

  const deleteAll = () => {
    onClear();
    setConfirmAll(false);
    setConfirmId(null);
  };

  const renderItem = ({ item }) => {
    const counts = countCategories(item.items);
    const warningCount = getWarnings(item, profile).length;
    const isConfirming = confirmId === item.id;

    return (
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <TouchableOpacity style={styles.cardMain} onPress={() => onSelect(item)}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            ) : (
              <View style={styles.noImage}>
                <Ionicons name="image-outline" size={28} color={Colors.gray} />
              </View>
            )}

            <View style={styles.cardInfo}>
              <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
              {item.brand ? <Text style={styles.brand} numberOfLines={1}>{item.brand}</Text> : null}

              <View style={styles.countRow}>
                {Object.keys(Categories).map((key) =>
                  counts[key] > 0 ? (
                    <View key={key} style={styles.countItem}>
                      <View style={[styles.dot, { backgroundColor: Categories[key].color }]} />
                      <Text style={styles.countText}>{counts[key]}</Text>
                    </View>
                  ) : null
                )}
              </View>

              <Text style={styles.date}>{formatDate(item.date)}</Text>
              {warningCount > 0 && <Text style={styles.warningText}>Uyarı: {warningCount}</Text>}
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={() => setConfirmId(item.id)}>
            <Ionicons name="trash-outline" size={24} color={Categories.cok_zararli.color} />
          </TouchableOpacity>
        </View>

        {isConfirming && (
          <View style={styles.confirmRow}>
            <Text style={styles.confirmText}>Bu ürün silinsin mi?</Text>
            <TouchableOpacity style={styles.yesButton} onPress={() => deleteOne(item.id)}>
              <Text style={styles.yesText}>Sil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.noButton} onPress={() => setConfirmId(null)}>
              <Text style={styles.noText}>Vazgeç</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Geçmiş</Text>
        {history.length > 0 && !confirmAll && (
          <TouchableOpacity onPress={() => setConfirmAll(true)}>
            <Text style={styles.clearText}>Tümünü sil</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.description}>Daha önce taradığınız ürünler burada saklanır.</Text>

      {confirmAll && (
        <View style={styles.confirmAllBox}>
          <Text style={styles.confirmAllText}>Taradığınız tüm ürünler silinecek. Emin misiniz?</Text>
          <View style={styles.confirmAllButtons}>
            <TouchableOpacity style={styles.yesButton} onPress={deleteAll}>
              <Text style={styles.yesText}>Evet, hepsini sil</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.noButton} onPress={() => setConfirmAll(false)}>
              <Text style={styles.noText}>Vazgeç</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={history}
        extraData={confirmId}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="time-outline" size={60} color={Colors.border} />
            <Text style={styles.emptyText}>Henüz bir ürün taramadınız.</Text>
            <TouchableOpacity style={styles.emptyButton} onPress={onGoScan}>
              <Text style={styles.emptyButtonText}>Barkod Tara</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingBottom: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  clearText: {
    color: Categories.cok_zararli.color,
    fontSize: 14,
  },
  description: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
    marginBottom: 14,
  },
  confirmAllBox: {
    backgroundColor: '#FDECEA',
    borderWidth: 1,
    borderColor: Categories.cok_zararli.color,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  confirmAllText: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 10,
  },
  confirmAllButtons: {
    flexDirection: 'row',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
  },
  noImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  brand: {
    fontSize: 13,
    color: Colors.textLight,
  },
  countRow: {
    flexDirection: 'row',
    marginTop: 6,
  },
  countItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 4,
  },
  countText: {
    fontSize: 13,
    color: Colors.text,
  },
  date: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 4,
  },
  warningText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Categories.cok_zararli.color,
    marginTop: 4,
  },
  deleteButton: {
    padding: 10,
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  confirmText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
  },
  yesButton: {
    backgroundColor: Categories.cok_zararli.color,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  yesText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  noButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  noText: {
    color: Colors.text,
    fontSize: 14,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textLight,
    marginTop: 10,
  },
  emptyButton: {
    marginTop: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});
