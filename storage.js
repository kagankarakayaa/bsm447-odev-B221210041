import AsyncStorage from "@react-native-async-storage/async-storage";

const ANAHTAR = "kaydedilenler";

export async function kayitlariGetir() {
  try {
    const metin = await AsyncStorage.getItem(ANAHTAR);
    return metin ? JSON.parse(metin) : [];
  } catch (e) {
    return [];
  }
}

async function kayitlariYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

export async function kayitliMi(id) {
  const liste = await kayitlariGetir();
  return liste.some((k) => k.pilot.Driver.driverId === id);
}

export async function kaydet(pilot, liderPuan) {
  const liste = await kayitlariGetir();
  const zatenVar = liste.some(
    (k) => k.pilot.Driver.driverId === pilot.Driver.driverId
  );
  if (!zatenVar) {
    await kayitlariYaz([...liste, { pilot, liderPuan }]);
  }
}

export async function cikar(id) {
  const liste = await kayitlariGetir();
  await kayitlariYaz(liste.filter((k) => k.pilot.Driver.driverId !== id));
}