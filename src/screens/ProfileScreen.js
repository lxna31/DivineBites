import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Switch,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen({ navigation }) {
  const [avatar, setAvatar] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [notifications, setNotifications] = useState({
    order: true,
    password: true,
    offers: true,
    newsletter: true,
  });

  // Load saved data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedFullName = await AsyncStorage.getItem("fullName");
        const storedEmail = await AsyncStorage.getItem("email");
        const storedAvatar = await AsyncStorage.getItem("avatar");
        const storedNotifs = await AsyncStorage.getItem("notifications");

        if (storedFullName) setFullName(storedFullName);
        if (storedEmail) setEmail(storedEmail);
        if (storedAvatar) setAvatar(storedAvatar);
        if (storedNotifs) setNotifications(JSON.parse(storedNotifs));
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };
    loadProfile();
  }, []);

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("fullName", fullName);
      await AsyncStorage.setItem("email", email);
      await AsyncStorage.setItem("avatar", avatar || "");
      await AsyncStorage.setItem("notifications", JSON.stringify(notifications));
      alert("Profile saved!");
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  const handleDiscard = () => {
    navigation.replace("Profile");
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      navigation.reset({
        index: 0,
        routes: [{ name: "Onboarding" }],
      });
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Section Title */}
      <Text style={styles.sectionHeader}>Personal information</Text>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={
            avatar ? { uri: avatar } : require("../../assets/avatar.jpg")
          }
          style={styles.avatar}
        />
        <View style={styles.avatarButtons}>
          <TouchableOpacity style={styles.smallBtn}>
            <Text style={styles.smallBtnText}>Change</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.smallBtn}
            onPress={() => setAvatar(null)}
          >
            <Text style={styles.smallBtnText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Inputs */}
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

      {/* Notifications */}
      <View style={styles.notifications}>
        <Text style={styles.sectionTitle}>Email notifications</Text>
        {[
          { key: "order", label: "Order statuses" },
          { key: "password", label: "Password changes" },
          { key: "offers", label: "Special offers" },
          { key: "newsletter", label: "Newsletter" },
        ].map((item) => (
          <View style={styles.switchRow} key={item.key}>
            <Text>{item.label}</Text>
            <Switch
              value={notifications[item.key]}
              onValueChange={(val) =>
                setNotifications({ ...notifications, [item.key]: val })
              }
            />
          </View>
        ))}
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>

      {/* Save / Discard */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.discardBtn} onPress={handleDiscard}>
          <Text style={styles.btnTextDark}>Discard changes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.btnTextLight}>Save changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#1e3a8a",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  avatarButtons: {
    flexDirection: "row",
  },
  smallBtn: {
    backgroundColor: "#ddd",
    padding: 6,
    borderRadius: 6,
    marginHorizontal: 5,
  },
  smallBtnText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  notifications: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  logoutButton: {
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  logoutText: {
    color: "#000",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  discardBtn: {
    backgroundColor: "#ccc",
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
  },
  saveBtn: {
    backgroundColor: "#1e3a8a",
    flex: 1,
    padding: 12,
    borderRadius: 8,
  },
  btnTextDark: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold",
  },
  btnTextLight: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
