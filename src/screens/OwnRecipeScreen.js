import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { sqliteService } from '../services/sqliteService';

const OwnRecipeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState("Lutong-Ulam");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userId] = useState('test-user'); // For testing purposes

  useFocusEffect(
    React.useCallback(() => {
      const loadRecipes = async () => {
        try {
          setLoading(true);
          const userRecipes = await sqliteService.getAllRecipes();
          console.log('Loaded recipes:', userRecipes.map(r => ({ id: r.id, name: r.name, userId: r.userId })));
          setRecipes(userRecipes);
        } catch (error) {
          console.error("Failed to load recipes", error);
          Alert.alert("Error", "Failed to load recipes");
        } finally {
          setLoading(false);
        }
      };
      loadRecipes();
    }, [])
  );

  const deleteRecipe = async (recipeId) => {
    try {
      await sqliteService.deleteRecipe(recipeId);
      const userRecipes = await sqliteService.getAllRecipes();
      setRecipes(userRecipes);
      Alert.alert("Success", "Recipe deleted successfully");
    } catch (error) {
      console.error("Failed to delete recipe", error);
      Alert.alert("Error", "Failed to delete recipe");
    }
  };

  const handleEdit = (recipe) => {
    navigation.navigate("AddRecipe", { item: recipe });
  };

  const handleCardPress = (recipe) => {
    navigation.navigate("RecipeDetail", { item: recipe });
  };

  const filteredRecipes = recipes.filter(
    (r) => r.category === selectedCategory
  );

  const renderRecipeCard = ({ item }) => {
    const getImageSource = (image) => {
      if (!image) return require('../../assets/icons/recipebook.png');
      
      // If it's already a require() result (from Constant.js), use it directly
      if (typeof image === 'number') return image;
      
      // If it's a string (from database)
      if (typeof image === 'string') {
        // Handle URLs
        if (image.startsWith('http') || image.startsWith('https')) {
          return { uri: image };
        }
        
        // Handle local image filenames by mapping them to their require statements
        switch (image) {
          case 'sinigangnababoy.png':
            return require('../../assets/images/sinigangnababoy.png');
          case 'sinigangnabangus.png':
            return require('../../assets/images/sinigangnabangus.png');
          case 'beefkarekare.png':
            return require('../../assets/images/beefkarekare.png');
          case 'crispypata.png':
            return require('../../assets/images/crispypata.png');
          case 'menudo.png':
            return require('../../assets/images/menudo.png');
          case 'torta.png':
            return require('../../assets/images/torta.png');
          case 'lumpianggulay.png':
            return require('../../assets/images/lumpianggulay.png');
          case 'fresh.png':
            return require('../../assets/images/fresh.png');
          case 'turon.png':
            return require('../../assets/images/turon.png');
          case 'puto.png':
            return require('../../assets/images/puto.png');
          case 'porksiomai.png':
            return require('../../assets/images/porksiomai.png');
          case 'sagot.png':
            return require('../../assets/images/sagot.png');
          case 'avocado.png':
            return require('../../assets/images/avocado.png');
          case 'mango.png':
            return require('../../assets/images/mango.png');
          case 'melon.png':
            return require('../../assets/images/melon.png');
          case 'buko.png':
            return require('../../assets/images/buko.png');
          default:
            return require('../../assets/icons/recipebook.png');
        }
      }
      
      // Fallback to placeholder
      return require('../../assets/icons/recipebook.png');
    };

    return (
      <Pressable onPress={() => handleCardPress(item)} style={styles.card}>
        <Image
          source={getImageSource(item.image)}
          style={styles.recipeImage}
          resizeMode="cover"
        />
        <Text style={styles.recipeName}>{item.name}</Text>

        <View style={styles.actionButtons}>
          <Pressable onPress={() => handleEdit(item)} style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </Pressable>
          <Pressable
            onPress={() =>
              Alert.alert("Confirm", "Delete this recipe?", [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", onPress: () => deleteRecipe(item.id) },
              ])
            }
            style={styles.deleteButton}
          >
            <Text style={styles.deleteButtonText}>Delete</Text>
          </Pressable>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Image
            source={require("../../assets/icons/arrowww.png")}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Own Recipes</Text>
      </View>

      <View style={styles.buttonContainer}>
        {["Lutong-Ulam", "Merienda", "Maiinom"].map((cat) => (
          <Pressable
            key={cat}
            style={[
              styles.button,
              selectedCategory === cat && styles.selectedButton,
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={styles.buttonText}>{cat}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.selectedCategoryText}>
        Selected Category: {selectedCategory}
      </Text>

      {loading ? (
        <Text style={styles.loadingText}>Loading recipes...</Text>
      ) : filteredRecipes.length === 0 ? (
        <Text style={styles.emptyText}>
          No recipes added in this category.
        </Text>
      ) : (
        <FlatList
          data={filteredRecipes}
          renderItem={renderRecipeCard}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.flatListContainer}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 6,
    paddingHorizontal: 16,
    marginBottom: 2,
  },
  backButton: {
    padding: 10,
    marginLeft: -11,
    marginBottom: 20,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginRight: 44,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#f57c00",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "30%",
  },
  selectedButton: {
    backgroundColor: "#ff8c00",
  },
  buttonText: {
    fontSize: 13,
    color: "#fff",
    fontWeight: "bold",
  },
  selectedCategoryText: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "500",
    textAlign: "center",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#666",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#666",
  },
  flatListContainer: {
    paddingBottom: 16,
  },
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 7,
  },
  recipeImage: {
    width: "100%",
    height: 130,
    borderRadius: 8,
    marginBottom: 8,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    width: "100%",
  },
  editButton: {
    flex: 1,
    backgroundColor: "#007bff",
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 6,
    alignItems: "center",
  },
  editButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#dc3545",
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 6,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
});

export default OwnRecipeScreen;
