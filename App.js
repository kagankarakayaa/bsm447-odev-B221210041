import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ListScreen from "./screens/ListScreen";
import DetailScreen from "./screens/DetailScreen";
import SavedScreen from "./screens/SavedScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListScreen} />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Sekmeler"
          component={Sekmeler}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={({ route }) => ({
           title: `${route.params.pilot.Driver.givenName} ${route.params.pilot.Driver.familyName}`,
          })}
         />
      </Stack.Navigator>
    </NavigationContainer>
  );
}