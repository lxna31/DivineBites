import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OnboardingScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const handleContinue = async () => {
    if (!fullName || !email) {
      alert("Please enter both your name and email");
      return;
    }

    try {
      await AsyncStorage.setItem("fullName", fullName);
      await AsyncStorage.setItem("email", email);
      navigation.replace("Home");
    } catch (error) {
      console.error("Error saving user info:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo centered */}
      <Image
        source={require("../../assets/logo.jpeg")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Card with restaurant info */}
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>DivineBites</Text>
          <Text style={styles.cardSubtitle}>Port Mourant, Berbice.</Text>
          <Text style={styles.cardText}>
            A small, intimate restaurant where every dish tells a story. 
            We specialize in homemade treats crafted with love and elegance.
          </Text>
        </View>
        <Image
          source={require("../../assets/restaurant.jpeg")} 
          style={styles.cardImage}
          resizeMode="cover"
        />
      </View>

      {/* Input fields */}
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      {/* Login button */}
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#1e3a8a",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFD700",
  },
  cardSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 5,
  },
  cardText: {
    fontSize: 14,
    color: "#fff",
    flexWrap: "wrap",
  },
  cardImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginLeft: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    width: "100%",
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#FFD700",
    paddingVertical: 14,
    borderRadius: 8,
    width: "100%",
  },
  buttonText: {
    color: "#000",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});
