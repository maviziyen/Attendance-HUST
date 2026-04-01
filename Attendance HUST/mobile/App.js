import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import StudentHomeScreen from "./src/screens/StudentHomeScreen";
import LecturerHomeScreen from "./src/screens/LecturerHomeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="StudentHome" component={StudentHomeScreen} options={{ title: "Student Dashboard" }} />
        <Stack.Screen name="LecturerHome" component={LecturerHomeScreen} options={{ title: "Lecturer Dashboard" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
