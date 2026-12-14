import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const API_URL = "https://api.jolpi.ca/ergast/f1/2024/driverstandings/";
const ROZET_RENKLERI = { 1: "#FFD700", 2: "#C0C0C0", 3: "#CD7F32" };

export default function ListScreen({ navigation }) {
  const [pilotlar, setPilotlar] = useState([]);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [arama, setArama] = useState("");

  useEffect(() => {
    veriCek();
  }, []);

  async function veriCek() {
    try {
      const cevap = await fetch(API_URL);
      const json = await cevap.json();
      setPilotlar(json.MRData.StandingsTable.StandingsLists[0].DriverStandings);
    } catch (e) {
      // Bağlantı yoksa uygulama çökmesin diye hata yutuluyor
    }
  }

  async function yenile() {
    setYenileniyor(true);
    await veriCek();
    setYenileniyor(false);
  }

  const filtreli = pilotlar.filter((p) => {
    const tamAd = `${p.Driver.givenName} ${p.Driver.familyName}`;
    return tamAd.toLowerCase().includes(arama.trim().toLowerCase());
  });

  const liderPuan = pilotlar.length > 0 ? Number(pilotlar[0].points) : 0;

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.arama}
        placeholder="Pilot ara…"
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />
      <FlatList
        data={filtreli}
        keyExtractor={(item) => item.Driver.driverId}
        keyboardShouldPersistTaps="handled"
        refreshing={yenileniyor}
        onRefresh={yenile}
        renderItem={({ item }) => {
          const sira = Number(item.position);
          const fark = liderPuan - Number(item.points);
          return (
            <TouchableOpacity
              style={styles.satir}
              onPress={() =>
                navigation.navigate("Detay", { pilot: item, liderPuan })
              }
            >
              {sira <= 3 ? (
                <View
                  style={[
                    styles.rozet,
                    { backgroundColor: ROZET_RENKLERI[sira] },
                  ]}
                >
                  <Text style={styles.rozetYazi}>{sira}</Text>
                </View>
              ) : (
                <Text style={styles.sira}>{item.position}</Text>
              )}
              <View style={styles.adAlani}>
                <Text style={styles.ad}>
                  {item.Driver.givenName} {item.Driver.familyName}
                </Text>
                <Text style={styles.fark}>
                  {fark === 0 ? "Lider" : `−${fark}`}
                </Text>
              </View>
              <Text style={styles.puan}>{item.points} p</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    fontSize: 16,
  },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  sira: { width: 36, fontSize: 18, fontWeight: "bold" },
  adAlani: { flex: 1 },
  ad: { fontSize: 16 },
  fark: { fontSize: 12, color: "#888" },
  puan: { fontSize: 16 },
  rozet: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  rozetYazi: { fontWeight: "bold" },
});