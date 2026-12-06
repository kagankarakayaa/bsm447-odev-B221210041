import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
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

function Satir({ etiket, deger }) {
  return (
    <View style={styles.satir}>
      <Text style={styles.etiket}>{etiket}</Text>
      <Text style={styles.deger}>{deger}</Text>
    </View>
  );
}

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

      <Satir etiket="Sıra" deger={pilot.position} />
      <Satir etiket="Puan" deger={pilot.points} />
      <Satir etiket="Galibiyet" deger={pilot.wins} />
      <Satir etiket="Uyruk" deger={uyruk} />
      <Satir etiket="Takım" deger={takim} />
      <Satir
        etiket="Lidere puan farkı"
        deger={fark === 0 ? "Lider" : `−${fark}`}
      />

      <TouchableOpacity
        style={[styles.dugme, kayitli && styles.dugmeKayitli]}
        onPress={kaydiDegistir}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? "Kaydedilenlerden çıkar" : "Kaydet"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, padding: 16 },
  baslik: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  satir: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  etiket: { fontSize: 16, color: "#666" },
  deger: { fontSize: 16, fontWeight: "600" },
  dugme: {
    marginTop: 24,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#1e88e5",
    alignItems: "center",
  },
  dugmeKayitli: { backgroundColor: "#e53935" },
  dugmeYazi: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});