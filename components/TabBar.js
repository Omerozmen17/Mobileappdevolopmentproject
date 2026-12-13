import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';

const TABS = [
  { key: 'ingredients', title: 'İçerikler', icon: 'list' },
  { key: 'scan', title: 'Tara', icon: 'barcode-outline' },
  { key: 'history', title: 'Geçmiş', icon: 'time-outline' },
  { key: 'profile', title: 'Profilim', icon: 'person-outline' },
];

export default function TabBar({ activeTab, onTabPress }) {
  // androidin alttaki tuşları menünün üstüne binmesin diye o tuşların yüksekliği kadar boşluk
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab;
        const color = isActive ? Colors.primary : Colors.gray;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            onPress={() => onTabPress(tab.key)}
          >
            <Ionicons name={tab.icon} size={24} color={color} />
            <Text style={[styles.tabText, { color: color }]}>{tab.title}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 12,
    marginTop: 2,
  },
});
