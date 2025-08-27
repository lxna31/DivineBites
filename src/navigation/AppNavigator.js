import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TouchableOpacity, Image } from "react-native";

import OnboardingScreen from "../screens/OnboardingScreen";
import HomeScreen from "../screens/HomeScreen";
import MenuScreen from "../screens/MenuScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Onboarding">
        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            headerTitle: () => (
              <Image
                source={require("../../assets/logo.jpeg")}
                style={{ width: 120, height: 50, resizeMode: "contain" }}
              />
            ),
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
                <Image
                  source={require("../../assets/avatar.jpg")}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    marginRight: 10,
                  }}
                />
              </TouchableOpacity>
            ),
            headerStyle: {
              backgroundColor: "#fff",
            },
          })}
        />
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
          options={{ title: "Our Menu" }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: "Profile" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
