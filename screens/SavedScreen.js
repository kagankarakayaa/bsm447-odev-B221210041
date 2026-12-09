import { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { kayitlariGetir } from "../storage";

export default function SavedScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then((liste) => {
        setKayitlar(liste);
        setYukleniyor(false);
      });
    }, [])
  );

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(k) => k.pilot.Driver.driverId}
      contentContainerStyle={kayitlar.length === 0 && styles.bosKapsayici}
      ListEmptyComponent={<Text style={styles.bos}>Henüz kayıt yok</Text>}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.satir}
          onPress={() =>
            navigation.navigate("Detay", {
              pilot: item.pilot,
              liderPuan: item.liderPuan,
            })
          }
        >
          <Text style={styles.sira}>{item.pilot.position}</Text>
          <Text style={styles.ad}>
            {item.pilot.Driver.givenName} {item.pilot.Driver.familyName}
          </Text>
          <Text style={styles.puan}>{item.pilot.points} p</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  ortala: { flex: 1, justifyContent: "center", alignItems: "center" },
  bosKapsayici: { flex: 1, justifyContent: "center" },
  bos: { textAlign: "center", color: "#888", fontSize: 16 },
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