import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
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
    name: "Chef’s Special Pasta",
    description: "Pasta with creamy sauce and herbs",
    price: "$5000",
    category: "Specials",
    image: require("../../assets/pasta.jpg"),
  },
  {
    id: "5",
    name: "Greek Salad",
    description: "A refreshing blend of cucumbers, tomatoes, red onions, olives and authentic feta cheese.",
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
    description: "Toasted bread topped with fresh tomatoes, basil and olive oil",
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
    description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream",
    price: "$2000",
    category: "Desserts",
    image: require("../../assets/tiramisu.jpeg"),
  },
  {
    id: "11",
    name: "Seafood Platter",
    description: "Chef’s mix of prawns, calamari, and fish served with lemon butter sauce",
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

export default function MenuScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Starters", "Mains", "Desserts", "Specials"];

  const filteredDishes = dishes.filter(
    (dish) =>
      (selectedCategory === "All" || dish.category === selectedCategory) &&
      dish.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Logo + Title */}
      <View style={styles.headerSection}>
        <Image source={require("../../assets/logo.jpeg")} style={styles.logo} />
        <Text style={styles.header}>Our Menu</Text>
      </View>

      {/* Search bar */}
      <TextInput
        style={styles.search}
        placeholder="Search dishes..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Categories */}
      <View style={styles.categories}>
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
      </View>

      {/* Menu list */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemDescription}>{item.description}</Text>
              <Text style={styles.menuItemPrice}>{item.price}</Text>
            </View>
            <Image source={item.image} style={styles.menuItemImage} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  headerSection: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  logo: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  header: { fontSize: 26, fontWeight: "bold", color: "#2c3e50" },

  search: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  categories: { flexDirection: "row", flexWrap: "wrap", marginBottom: 20 },
  categoryButton: {
    backgroundColor: "#ecf0f1",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  activeCategory: { backgroundColor: "#f8b400" },
  categoryText: { fontSize: 14, fontWeight: "500" },
  activeText: { color: "#fff" },

  menuItem: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
    alignItems: "center",
  },
  menuItemContent: { flex: 1 },
  menuItemName: { fontSize: 18, fontWeight: "bold", color: "#333" },
  menuItemDescription: { fontSize: 12, color: "#777", marginBottom: 5 },
  menuItemPrice: { fontSize: 16, fontWeight: "600", color: "#27ae60" },
  menuItemImage: { width: 80, height: 80, borderRadius: 10, marginLeft: 10 },
});
