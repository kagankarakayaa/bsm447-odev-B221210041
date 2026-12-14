import { useCallback, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { kayitlariGetir } from "../storage";

export default function SavedScreen() {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(k) => k.pilot.Driver.driverId}
      renderItem={({ item }) => (
        <View style={styles.satir}>
          <Text style={styles.sira}>{item.pilot.position}</Text>
          <Text style={styles.ad}>
            {item.pilot.Driver.givenName} {item.pilot.Driver.familyName}
          </Text>
          <Text style={styles.puan}>{item.pilot.points} p</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  satir: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  sira: { width: 36, fontSize: 18, fontWeight: "bold" },
  ad: { flex: 1, fontSize: 16 },
  puan: { fontSize: 16 },
});