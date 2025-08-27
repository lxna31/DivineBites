import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

const dishes = [
  {
    id: "1",
    name: "Garlic Bread",
    description: "Crispy bread with garlic and butter",
    price: "$1000",
    category: "Starters",
    image: require("../../assets/garlic-bread.jpeg"),
  },
  {
    id: "2",
    name: "Grilled Fish",
    description: "Tender fish grilled to perfection",
    price: "$3500",
    category: "Mains",
    image: require("../../assets/grilled-fish.jpg"),
  },
  {
    id: "3",
    name: "Chocolate Cake",
    description: "Rich and moist chocolate cake",
    price: "$1500",
    category: "Desserts",
    image: require("../../assets/chocolate-cake.jpg"),
  },
  {
    id: "4",
    name: "Chef's Special Pasta",
    description: "Pasta with creamy sauce and herbs",
    price: "$5000",
    category: "Specials",
    image: require("../../assets/pasta.jpg"),
  },
  {
    id: "5",
    name: "Greek Salad",
    description:
      "A refreshing blend of cucumbers, tomatoes, red onions, olives and authentic feta cheese.",
    price: "$1500",
    category: "Starters",
    image: require("../../assets/greek-salad.jpg"),
  },
  {
    id: "6",
    name: "Grilled Chicken",
    description: "Juicy chicken grilled to perfection with herbs",
    price: "$3500",
    category: "Mains",
    image: require("../../assets/grilled-chicken.jpg"),
  },
  {
    id: "7",
    name: "Lemon Cake",
    description: "Soft lemon cake with a zesty glaze",
    price: "$1500",
    category: "Desserts",
    image: require("../../assets/lemoncake.jpg"),
  },
  {
    id: "8",
    name: "Bruschetta",
    description:
      "Toasted bread topped with fresh tomatoes, basil and olive oil",
    price: "$1200",
    category: "Starters",
    image: require("../../assets/bruschetta.jpg"),
  },
  {
    id: "9",
    name: "Steak & Fries",
    description: "Grilled sirloin steak served with golden fries",
    price: "$6000",
    category: "Mains",
    image: require("../../assets/steakandfries.jpg"),
  },
  {
    id: "10",
    name: "Tiramisu",
    description:
      "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream",
    price: "$2000",
    category: "Desserts",
    image: require("../../assets/tiramisu.jpeg"),
  },
  {
    id: "11",
    name: "Seafood Platter",
    description:
      "Chef's mix of prawns, calamari, and fish served with lemon butter sauce",
    price: "$7500",
    category: "Specials",
    image: require("../../assets/seafood-platter.jpg"),
  },
  {
    id: "12",
    name: "Veggie Burger",
    description: "Plant-based patty with lettuce, tomato, and vegan mayo",
    price: "$2500",
    category: "Mains",
    image: require("../../assets/veggie-burger.jpg"),
  },
  {
    id: "13",
    name: "Cheesecake",
    description: "Creamy New York-style cheesecake with a graham cracker crust",
    price: "$2200",
    category: "Desserts",
    image: require("../../assets/cheesecake.jpg"),
  },
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Starters", "Mains", "Desserts", "Specials"];

  const filteredDishes = dishes.filter(
    (dish) =>
      (selectedCategory === "All" || dish.category === selectedCategory) &&
      dish.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleProfilePress = () => {
    navigation.navigate("Profile");
  };

  const handleNotificationPress = () => {
    Alert.alert("Notifications", "You have 3 new notifications!");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Center Logo */}
        <View style={styles.logoWrapper}>
          <Image
            source={require("../../assets/logo.jpeg")} 
            style={styles.logoImage}
          />
        </View>

      
        <View style={styles.profileSection}>
          <TouchableOpacity
            style={styles.profileAvatar}
            onPress={handleProfilePress}
          >
            <Image
              source={require("../../assets/avatar.jpg")} // profile avatar
              style={styles.avatarImage}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Divine Bites</Text>
            <Text style={styles.heroSubtitle}>
              Port Mourant, Berbice. 
            </Text>
            <Text style={styles.heroDescription}>
              A small, intimate restaurant where every dish tells a story. 
              We specialize in homemade treats crafted with love and elegance.
            </Text>
            <TextInput
              style={styles.search}
              placeholder="Search dishes..."
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Image
            source={require("../../assets/restaurant.jpeg")}
            style={styles.heroImage}
          />
        </View>


        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.activeText,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Food List */}
        <FlatList
          data={filteredDishes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.dishDescription}>{item.description}</Text>
                <Text style={styles.dishPrice}>{item.price}</Text>
              </View>
              <Image source={item.image} style={styles.menuItemImage} />
            </View>
          )}
          showsVerticalScrollIndicator={true}
          persistentScrollbar={true}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // Header
  header: {
    backgroundColor: "#1e3a8a",
    paddingVertical: 50,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  logoWrapper: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -20 }],
  },
  logoImage: {
    width: 60,
    height: 60,
    borderRadius: 20, 
    resizeMode: "cover",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    right: 20,
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 18,
  },

  // Main content
  mainContent: {
    flex: 1,
    padding: 15,
    paddingTop: 0,
  },

  // Hero
  hero: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    padding: 15,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  heroTitle: { fontSize: 22, fontWeight: "bold", color: "#1e3a8a" },
  heroSubtitle: { fontSize: 16, color: "black", marginVertical: 5 },
  heroDescription: { fontSize: 13, color: "black", marginVertical: 5 },
  heroImage: { width: 110, height: 110, borderRadius: 5, marginLeft: 20 },
  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 50,
    padding: 8,
    marginTop: 8,
    backgroundColor: "#fff",
  },

  // Categories
  categories: { marginBottom: 10 },
  categoryButton: {
    backgroundColor: "#e5e7eb",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    minWidth: 80,
    alignItems: "center",
  },
  activeCategory: { backgroundColor: "#fbbf24" },
  categoryText: { fontSize: 14, fontWeight: "500" },
  activeText: { color: "#fff" },

  // Food list
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
  },
  menuItemText: { flex: 1, marginRight: 10 },
  dishName: { fontSize: 18, fontWeight: "bold", color: "#333" },
  dishDescription: { fontSize: 12, color: "#777", marginVertical: 3 },
  dishPrice: { fontSize: 16, fontWeight: "600", color: "#27ae60" },
  menuItemImage: { width: 80, height: 80, borderRadius: 10 },
});
