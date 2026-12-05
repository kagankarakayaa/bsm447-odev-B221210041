import { View, Text, StyleSheet } from "react-native";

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
  const fark = liderPuan - Number(pilot.points);
  const takim = pilot.Constructors.map((t) => t.name).join(", ");
  const uyruk = UYRUKLAR[pilot.Driver.nationality] || pilot.Driver.nationality;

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
});