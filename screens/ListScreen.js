import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Button,
  Alert,
  StyleSheet,
} from "react-native";

const API_URL = "https://api.jolpi.ca/ergast/f1/2024/driverstandings/";
const ROZET_RENKLERI = { 1: "#FFD700", 2: "#C0C0C0", 3: "#CD7F32" };

export default function ListScreen({ navigation }) {
  const [pilotlar, setPilotlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState("");

  useEffect(() => {
    veriCek();
  }, []);

  async function veriCek(yenileme = false) {
    try {
      if (yenileme) {
        setYenileniyor(true);
      } else {
        setYukleniyor(true);
      }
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
      if (yenileme && pilotlar.length > 0) {
        Alert.alert(
          "Yenilenemedi",
          "İnternet bağlantını kontrol et. Eski liste gösteriliyor."
        );
      } else {
        setHata("Veri alınamadı. İnternet bağlantını kontrol et.");
      }
    } finally {
      setYukleniyor(false);
      setYenileniyor(false);
    }
  }

  const filtreli = pilotlar.filter((p) => {
    const tamAd = `${p.Driver.givenName} ${p.Driver.familyName}`;
    return tamAd.toLowerCase().includes(arama.trim().toLowerCase());
  });

  const liderPuan = pilotlar.length > 0 ? Number(pilotlar[0].points) : 0;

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
        <Button title="Tekrar dene" onPress={() => veriCek()} />
      </View>
    );
  }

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
        onRefresh={() => veriCek(true)}
        ListEmptyComponent={
          <Text style={styles.bos}>Sonuç bulunamadı</Text>
        }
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
  ortala: { flex: 1, justifyContent: "center", alignItems: "center" },
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    fontSize: 16,
  },
  bos: { textAlign: "center", marginTop: 24, color: "#888" },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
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