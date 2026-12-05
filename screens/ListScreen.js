import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const API_URL = "https://api.jolpi.ca/ergast/f1/2024/driverstandings/";

export default function ListScreen({ navigation }) {
  const [pilotlar, setPilotlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    veriCek();
  }, []);

  async function veriCek() {
    try {
      setYukleniyor(true);
      setHata(null);
      const cevap = await fetch(API_URL);
      if (!cevap.ok) {
        throw new Error("Sunucu hatası");
      }
      const json = await cevap.json();
      const liste =
        json.MRData.StandingsTable.StandingsLists[0].DriverStandings;
      setPilotlar(liste);
    } catch (e) {
      setHata("Veri alınamadı. İnternet bağlantını kontrol et.");
    } finally {
      setYukleniyor(false);
    }
  }

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.ortala}>
        <Text>{hata}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={pilotlar}
      keyExtractor={(item) => item.Driver.driverId}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.satir}
          onPress={() => navigation.navigate("Detay", { pilot: item })}
        >
          <Text style={styles.sira}>{item.position}</Text>
          <Text style={styles.ad}>
            {item.Driver.givenName} {item.Driver.familyName}
          </Text>
          <Text style={styles.puan}>{item.points} p</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, justifyContent: "center", alignItems: "center" },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  sira: { width: 36, fontSize: 18, fontWeight: "bold" },
  ad: { flex: 1, fontSize: 16 },
  puan: { fontSize: 16 },
});