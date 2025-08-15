import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
    Image,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import CategoriesFilter from "../components/CategoriesFilter";
import RecipeCard from "../components/RecipeCard";
import SearchFilter from "../components/SearchFilter";
import { recipeList } from "../Constant";

const RecipeListScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState("Lutong-Ulam");
  const [searchQuery, setSearchQuery] = useState("");
  const navigation = useNavigation();

  const filteredRecipes = recipeList.filter((recipe) => {
    return (
      recipe.category === selectedCategory &&
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Kusina ni Lola</Text>
        <View style={styles.iconContainer}>
          <Pressable onPress={() => navigation.navigate("Favorites")}>
            <Image
              source={require("../../assets/icons/love.png")}
              style={styles.icon}
            />
          </Pressable>
          <Pressable onPress={() => navigation.navigate("OwnRecipes")}>
            <Image
              source={require("../../assets/icons/recipebook.png")}
              style={styles.icon}
            />
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <SearchFilter
        icon="search"
        placeholder="Enter your favourite recipe"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Categories */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <CategoriesFilter
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      </View>

      <Text style={styles.selectedCategoryText}>{selectedCategory}</Text>

      <View style={[styles.sectionContainer, { flex: 1 }]}>
        <RecipeCard recipeList={filteredRecipes} />
      </View>

      <View style={styles.buttonContainer}>
        <Pressable
          style={styles.iconButton}
          onPress={() => navigation.navigate("AddRecipe")}
        >
          <Image
            source={require("../../assets/icons/add.png")}
            style={styles.iconOnly}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 25,
    height: 25,
    marginLeft: 10,
  },
  sectionContainer: {
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#3c444c",
    marginBottom: 10,
  },
  selectedCategoryText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    marginTop: 10,
    marginBottom: 4,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 30,
    right: 20,
  },
  iconButton: {
    width: 60,
    height: 60,
    backgroundColor: "#f57c00",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3.5,
  },
  iconOnly: {
    width: 28,
    height: 28,
    tintColor: "#fff",
  },
});

export default RecipeListScreen;
