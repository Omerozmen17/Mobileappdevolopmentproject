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
import Checkbox from 'expo-checkbox';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';
import { ALLERGENS } from '../data/allergens';
import { CONDITIONS } from '../data/conditions';

export default function ProfileScreen({ profile, onChange }) {
  const [section, setSection] = useState('allergens');
  const [search, setSearch] = useState('');
  const [onlySelected, setOnlySelected] = useState(false);

  // listName: allergens ya da conditions
  const toggle = (listName, id) => {
    const current = profile[listName];
    let newList;
    if (current.includes(id)) {
      newList = current.filter((item) => item !== id);
    } else {
      newList = [...current, id];
    }
    onChange({ ...profile, [listName]: newList });
  };

  const searchText = search.trim().toLowerCase();

  const filteredAllergens = ALLERGENS.filter((item) => {
    if (onlySelected && !profile.allergens.includes(item.id)) {
      return false;
    }
    if (searchText === '') {
      return true;
    }
    return (
      item.name.toLowerCase().includes(searchText) ||
      item.group.toLowerCase().includes(searchText) ||
      item.keywords.some((keyword) => keyword.includes(searchText))
    );
  });

  const renderAllergen = ({ item }) => {
    const selected = profile.allergens.includes(item.id);
    return (
      <TouchableOpacity style={styles.row} onPress={() => toggle('allergens', item.id)}>
        <View pointerEvents="none">
          <Checkbox
            value={selected}
            onValueChange={() => {}}
            color={selected ? Colors.primary : undefined}
          />
        </View>
        <View style={styles.rowText}>
          <Text style={styles.rowTitle}>{item.name}</Text>
          <Text style={styles.rowSub}>{item.group}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profilim</Text>
      <Text style={styles.description}>
        Alerjilerini ve sağlık durumunu seç, taradığın ürünlerde sana özel uyarı göstereyim.
        Seçimlerin sadece bu telefonda saklanır.
      </Text>

      <View style={styles.segment}>
        <TouchableOpacity
          style={[styles.segmentButton, section === 'allergens' && styles.segmentActive]}
          onPress={() => setSection('allergens')}
        >
          <Text style={[styles.segmentText, section === 'allergens' && styles.segmentTextActive]}>
            Alerjilerim ({profile.allergens.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.segmentButton, section === 'conditions' && styles.segmentActive]}
          onPress={() => setSection('conditions')}
        >
          <Text style={[styles.segmentText, section === 'conditions' && styles.segmentTextActive]}>
            Sağlık durumum ({profile.conditions.length})
          </Text>
        </TouchableOpacity>
      </View>

      {section === 'allergens' ? (
        <View style={styles.listArea}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color={Colors.gray} />
            <TextInput
              style={styles.searchInput}
              placeholder="Alerjen ara (örn. fındık, bal)"
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity
            style={[styles.selectedChip, onlySelected && styles.selectedChipActive]}
            onPress={() => setOnlySelected(!onlySelected)}
          >
            <Text style={[styles.selectedChipText, onlySelected && styles.selectedChipTextActive]}>
              Sadece seçtiklerim
            </Text>
          </TouchableOpacity>

          <FlatList
            data={filteredAllergens}
            keyExtractor={(item) => item.id}
            renderItem={renderAllergen}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.emptyText}>Alerjen bulunamadı.</Text>}
          />
        </View>
      ) : (
        <ScrollView style={styles.listArea}>
          {CONDITIONS.map((condition) => {
            const selected = profile.conditions.includes(condition.id);
            return (
              <TouchableOpacity
                key={condition.id}
                style={styles.conditionCard}
                onPress={() => toggle('conditions', condition.id)}
              >
                <View pointerEvents="none">
                  <Checkbox
                    value={selected}
                    onValueChange={() => {}}
                    color={selected ? Colors.primary : undefined}
                  />
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{condition.name}</Text>
                  <Text style={styles.rowSub}>{condition.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
          <Text style={styles.note}>
            Bu uyarılar bilgilendirme amaçlıdır. Hastalığınız veya alerjiniz varsa ürün etiketini ve
            doktorunuzun önerilerini esas alın.
          </Text>
        </ScrollView>
      )}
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
  segment: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: Colors.primary,
  },
  segmentText: {
    fontSize: 14,
    color: Colors.primary,
  },
  segmentTextActive: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  listArea: {
    flex: 1,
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
  selectedChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginVertical: 10,
  },
  selectedChipActive: {
    backgroundColor: Colors.primary,
  },
  selectedChipText: {
    color: Colors.primary,
    fontSize: 14,
  },
  selectedChipTextActive: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  rowText: {
    flex: 1,
    marginLeft: 12,
  },
  rowTitle: {
    fontSize: 16,
    color: Colors.text,
  },
  rowSub: {
    fontSize: 13,
    color: Colors.textLight,
    marginTop: 2,
  },
  conditionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textLight,
    marginTop: 30,
  },
  note: {
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
    marginVertical: 16,
  },
});
