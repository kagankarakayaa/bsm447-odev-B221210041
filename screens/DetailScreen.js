import { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { kayitliMi, kaydet, cikar } from "../storage";

const UYRUKLAR = {
  Dutch: "Hollandalı",
  British: "İngiliz",
  Monegasque: "Monakolu",
  Spanish: "İspanyol",
  Australian: "Avustralyalı",
  Mexican: "Meksikalı",
  Canadian: "Kanadalı",
  German: "Alman",
  French: "Fransız",
  Thai: "Taylandlı",
  Japanese: "Japon",
  Danish: "Danimarkalı",
  Chinese: "Çinli",
  American: "Amerikalı",
  Finnish: "Fin",
  "New Zealander": "Yeni Zelandalı",
  Argentine: "Arjantinli",
  Brazilian: "Brezilyalı",
  Italian: "İtalyan",
  Russian: "Rus",
  Belgian: "Belçikalı",
  Swiss: "İsviçreli",
  Austrian: "Avusturyalı",
};

export default function DetailScreen({ route }) {
  const { pilot, liderPuan } = route.params;
  const id = pilot.Driver.driverId;
  const fark = liderPuan - Number(pilot.points);
  const takim = pilot.Constructors.map((t) => t.name).join(", ");
  const uyruk = UYRUKLAR[pilot.Driver.nationality] || pilot.Driver.nationality;

  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    kayitliMi(id).then(setKayitli);
  }, []);

  async function kaydiDegistir() {
    if (kayitli) {
      await cikar(id);
      setKayitli(false);
    } else {
      await kaydet(pilot, liderPuan);
      setKayitli(true);
    }
  }

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>
        {pilot.Driver.givenName} {pilot.Driver.familyName}
      </Text>
      <Text style={styles.bilgi}>Sıra: {pilot.position}</Text>
      <Text style={styles.bilgi}>Puan: {pilot.points}</Text>
      <Text style={styles.bilgi}>Galibiyet: {pilot.wins}</Text>
      <Text style={styles.bilgi}>Uyruk: {uyruk}</Text>
      <Text style={styles.bilgi}>Takım: {takim}</Text>
      <Text style={styles.bilgi}>
        Lidere puan farkı: {fark === 0 ? "Lider" : `−${fark}`}
      </Text>
      <View style={{ marginTop: 24 }}>
        <Button
          title={kayitli ? "Kaydedilenlerden çıkar" : "Kaydet"}
          onPress={kaydiDegistir}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, padding: 16 },
  baslik: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  bilgi: { fontSize: 16, marginBottom: 8 },
});