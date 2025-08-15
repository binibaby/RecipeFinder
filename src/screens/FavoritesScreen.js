import { MaterialIcons } from "@expo/vector-icons"; // Make sure to install @expo/vector-icons if not already
import React from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavorites } from "../contexts/FavoritesContext";

const FavoritesScreen = ({ navigation }) => {
  const { favorites, removeFromFavorites } = useFavorites();

  const handleDelete = (id) => {
    Alert.alert(
      "Remove Favorite",
      "Are you sure you want to remove this recipe from your favorites?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Remove", style: "destructive", onPress: () => removeFromFavorites(id) },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => navigation.navigate("RecipeDetails", { item })}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image source={item.image} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Delete Button */}
      <TouchableOpacity
        onPress={() => handleDelete(item.id)}
        style={styles.deleteButton}
      >
        <MaterialIcons name="delete" size={24} color="#ff4d4d" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Image
          source={require("../../assets/icons/arrowww.png")}
          style={styles.backIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.title}>My Favorite Recipes</Text>

      {favorites.length === 0 ? (
        <Text style={styles.emptyText}>No favorites yet</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 1,
    textAlign: "center",
    marginTop: 5,
  },
  emptyText: {
    fontSize: 18,
    textAlign: "center",
    color: "#888",
    marginTop: 40,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 10,
    zIndex: 10,
    padding: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginTop: 38,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
    alignSelf: "flex-start",
  },
});
