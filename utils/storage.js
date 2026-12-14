import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'scan_history';
const PROFILE_KEY = 'user_profile';

export async function loadHistory() {
  try {
    const json = await AsyncStorage.getItem(HISTORY_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.log('Geçmiş okunamadı', error);
    return [];
  }
}

export async function saveHistory(history) {
  try {
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.log('Geçmiş kaydedilemedi', error);
  }
}

// Profil: seçilen alerjenler ve sağlık durumları
export async function loadProfile() {
  try {
    const json = await AsyncStorage.getItem(PROFILE_KEY);
    const data = json ? JSON.parse(json) : {};
    return {
      allergens: data.allergens || [],
      conditions: data.conditions || [],
    };
  } catch (error) {
    console.log('Profil okunamadı', error);
    return { allergens: [], conditions: [] };
  }
}

export async function saveProfile(profile) {
  try {
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.log('Profil kaydedilemedi', error);
  }
}
