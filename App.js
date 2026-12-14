import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TabBar from './components/TabBar';
import IngredientsScreen from './screens/IngredientsScreen';
import ScanScreen from './screens/ScanScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import ProductScreen from './screens/ProductScreen';
import { loadHistory, saveHistory, loadProfile, saveProfile } from './utils/storage';
import Colors from './constants/Colors';

export default function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [history, setHistory] = useState([]);
  const [profile, setProfile] = useState({ allergens: [], conditions: [] });
  // null değilse ürün detay ekranı açılıyor
  const [selectedProduct, setSelectedProduct] = useState(null);

  // uygulama açılınca kayıtlı geçmişi ve profili yükle
  useEffect(() => {
    loadHistory().then((data) => setHistory(data));
    loadProfile().then((data) => setProfile(data));
  }, []);

  // Telefonun geri tuşu: önce ürün detayını kapat, sonra Tara sekmesine dön zaten Tara sekmesindeysek uygulamadan çık
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selectedProduct) {
        setSelectedProduct(null);
        return true;
      }
      if (activeTab !== 'scan') {
        setActiveTab('scan');
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [selectedProduct, activeTab]);

  // geçmiş her değiştiğinde hem state'i hem de telefondaki kaydı güncelle
  const updateHistory = (newHistory) => {
    setHistory(newHistory);
    saveHistory(newHistory);
  };

  const handleProfileChange = (newProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
  };

  const handleProductFound = (product) => {
    // aynı ürün daha önce taranmışsa eskisini silip en üste ekleme
    const filtered = history.filter((item) => item.barcode !== product.barcode);
    updateHistory([product, ...filtered]);
    setSelectedProduct(product);
  };

  const handleDelete = (id) => {
    updateHistory(history.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    updateHistory([]);
  };

  const changeTab = (tab) => {
    setSelectedProduct(null);
    setActiveTab(tab);
  };

  const renderScreen = () => {
    if (selectedProduct) {
      return (
        <ProductScreen
          product={selectedProduct}
          profile={profile}
          onBack={() => setSelectedProduct(null)}
        />
      );
    }
    if (activeTab === 'ingredients') {
      return <IngredientsScreen />;
    }
    if (activeTab === 'history') {
      return (
        <HistoryScreen
          history={history}
          profile={profile}
          onSelect={setSelectedProduct}
          onDelete={handleDelete}
          onClear={handleClear}
          onGoScan={() => changeTab('scan')}
        />
      );
    }
    if (activeTab === 'profile') {
      return <ProfileScreen profile={profile} onChange={handleProfileChange} />;
    }
    return <ScanScreen onProductFound={handleProductFound} />;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar style="dark" />
        <View style={styles.screen}>{renderScreen()}</View>
        <TabBar activeTab={activeTab} onTabPress={changeTab} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  screen: {
    flex: 1,
  },
});
