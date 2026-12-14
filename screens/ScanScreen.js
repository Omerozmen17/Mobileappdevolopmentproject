import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';
import { getProduct } from '../utils/api';
import { analyzeProduct } from '../utils/analyze';

export default function ScanScreen({ onProductFound }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isScanning, setIsScanning] = useState(false);
  const [barcode, setBarcode] = useState('');
  const [loading, setLoading] = useState(false);
  const isProcessing = useRef(false);

  // Kamera açıkken telefonun geri tuşuna basılırsa uygulamadan çıkmasın, sadece kamera kapansın
  useEffect(() => {
    if (!isScanning) {
      return;
    }
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setIsScanning(false);
      return true;
    });
    return () => subscription.remove();
  }, [isScanning]);

  const searchProduct = async (code) => {
    const cleanCode = code.trim();

    if (!/^\d{8,13}$/.test(cleanCode)) {
      Alert.alert('Geçersiz Barkod', 'Barkod 8 ile 13 haneli bir sayı olmalıdır.');
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      const product = await getProduct(cleanCode);

      if (product === null) {
        Alert.alert(
          'Ürün Bulunamadı',
          'Bu barkoda ait ürün veritabanında yok. Başka bir ürün deneyebilirsiniz.'
        );
        return;
      }

      const analysis = analyzeProduct(product);

      if (analysis.items.length === 0) {
        Alert.alert(
          'İçerik Bilgisi Yok',
          'Ürün bulundu ama içindekiler listesi veritabanına girilmemiş.'
        );
        return;
      }

      const newProduct = {
        id: Date.now().toString(),
        barcode: cleanCode,
        name: product.product_name_tr || product.product_name || 'İsimsiz Ürün',
        brand: product.brands || '',
        image: product.image_front_small_url || null,
        items: analysis.items,
        allergens: analysis.allergens,
        nutrition: analysis.nutrition,
        date: new Date().toISOString(),
      };

      setBarcode('');
      onProductFound(newProduct);
    } catch (error) {
      console.log(error);
      Alert.alert(
        'Bağlantı Hatası',
        'Ürün bilgisi alınamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.'
      );
    } finally {
      setLoading(false);
    }
  };

  const openCamera = async () => {
    if (!permission || !permission.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          'Kamera İzni Gerekli',
          'Barkod okutmak için kamera izni vermelisiniz. Barkod numarasını aşağıya elle de yazabilirsiniz.'
        );
        return;
      }
    }
    isProcessing.current = false;
    setIsScanning(true);
  };

  const handleBarcodeScanned = (result) => {
    if (isProcessing.current) {
      return;
    }
    isProcessing.current = true;
    setIsScanning(false);
    searchProduct(result.data);
  };

  // Kamera açıkken sadece kamerayı gösterme
  if (isScanning) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'] }}
          onBarcodeScanned={handleBarcodeScanned}
        />
        <View style={styles.frame} />
        <View style={styles.cameraBottom}>
          <Text style={styles.cameraHint}>Barkodu çerçevenin içine getirin</Text>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setIsScanning(false)}>
            <Text style={styles.cancelText}>İptal</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Barkod Tara</Text>
      <Text style={styles.description}>
        Paketli bir gıdanın barkodunu okutun, içindekilerin ne olduğunu tek tek görün.
      </Text>

      <TouchableOpacity style={styles.scanButton} onPress={openCamera} disabled={loading}>
        <Ionicons name="barcode-outline" size={64} color={Colors.white} />
        <Text style={styles.scanButtonText}>Kamerayı Aç</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>veya barkod numarasını yazın</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Barkod numarası"
          keyboardType="number-pad"
          maxLength={13}
          value={barcode}
          onChangeText={setBarcode}
        />
        <TouchableOpacity
          style={[styles.searchButton, loading && styles.disabledButton]}
          onPress={() => searchProduct(barcode)}
          disabled={loading}
        >
          <Text style={styles.searchButtonText}>Ara</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Ürün bilgileri getiriliyor...</Text>
        </View>
      )}

      <Text style={styles.sourceText}>
        Ürün bilgileri Open Food Facts veritabanından alınmaktadır.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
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
    marginBottom: 24,
  },
  scanButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 30,
    alignItems: 'center',
  },
  scanButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  orText: {
    textAlign: 'center',
    color: Colors.textLight,
    marginVertical: 20,
  },
  inputRow: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
    marginLeft: 8,
  },
  disabledButton: {
    backgroundColor: Colors.gray,
  },
  searchButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingBox: {
    alignItems: 'center',
    marginTop: 30,
  },
  loadingText: {
    marginTop: 10,
    color: Colors.textLight,
  },
  sourceText: {
    marginTop: 'auto',
    fontSize: 12,
    color: Colors.gray,
    textAlign: 'center',
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  camera: {
    flex: 1,
  },
  frame: {
    position: 'absolute',
    top: '30%',
    left: '10%',
    right: '10%',
    height: 160,
    borderWidth: 3,
    borderColor: Colors.white,
    borderRadius: 10,
  },
  cameraBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  cameraHint: {
    color: Colors.white,
    fontSize: 15,
    marginBottom: 12,
  },
  cancelButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 8,
  },
  cancelText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
