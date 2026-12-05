import { View, Text } from "react-native";

export default function DetailScreen({ route }) {
  const { pilot } = route.params;
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>
        {pilot.Driver.givenName} {pilot.Driver.familyName}
      </Text>
      <Text>{pilot.points} puan</Text>
    </View>
  );
}