import { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import IngredientItem from '../components/IngredientItem';
import { INGREDIENTS } from '../data/ingredients';
import Colors, { Categories } from '../constants/Colors';

export default function IngredientsScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // filtre butonları: Tümü + her kategori
  const filterButtons = [{ key: 'all', title: 'Tümü' }];
  Object.keys(Categories).forEach((key) => {
    filterButtons.push({ key: key, title: Categories[key].title });
  });

  const searchText = search.trim().toLowerCase();

  const filteredList = INGREDIENTS.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    if (searchText === '') {
      return true;
    }
    // hem isimde hem de anahtar kelimelerde arıyorum (örn. E330 yazınca da bulsun)
    const nameMatch = item.name.toLowerCase().includes(searchText);
    const keywordMatch = item.keywords.some((keyword) => keyword.includes(searchText));
    return nameMatch || keywordMatch;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gıda İçerikleri</Text>
      <Text style={styles.description}>
        Etiketlerde sık gördüğümüz içerikler. Ne olduğunu öğrenmek için üstüne dokunun.
      </Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={Colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="İçerik ara (örn. şeker, E330)"
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        contentContainerStyle={styles.filterContent}
      >
        {filterButtons.map((filter) => {
          const isSelected = filter.key === selectedCategory;
          return (
            <TouchableOpacity
              key={filter.key}
              style={[styles.filterButton, isSelected && styles.filterButtonActive]}
              onPress={() => setSelectedCategory(filter.key)}
            >
              <Text style={[styles.filterText, isSelected && styles.filterTextActive]}>
                {filter.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <IngredientItem title={item.name} category={item.category} info={item.info} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aradığınız içerik listede bulunamadı.</Text>
        }
        ListFooterComponent={
          <Text style={styles.sourceText}>
            Kaynak: Dünya Sağlık Örgütü (WHO) ve Avrupa Gıda Güvenliği Otoritesi (EFSA)
            yayınları. Bilgiler genel bilgilendirme amaçlıdır.
          </Text>
        }
        keyboardShouldPersistTaps="handled"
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  description: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
    marginBottom: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    marginLeft: 6,
  },
  filterList: {
    flexGrow: 0,
    flexShrink: 0,
    height: 44,
    marginVertical: 8,
  },
  filterContent: {
    alignItems: 'center',
  },
  filterButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    color: Colors.primary,
    fontSize: 14,
  },
  filterTextActive: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textLight,
    marginTop: 30,
  },
  sourceText: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
    marginVertical: 16,
  },
});
