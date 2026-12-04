import { View, Text, Button } from "react-native";

export default function ListScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Liste ekranı</Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate("Detay", { ad: "Deneme Pilotu" })}
      />
    </View>
  );
}