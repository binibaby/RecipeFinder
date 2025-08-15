import React from 'react';
import {
    Alert,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { authService } from '../appwrite/authService';
import { databaseService } from '../appwrite/databaseService';

const AppwriteTestScreen = ({ navigation }) => {
  const createSampleRecipes = async () => {
    try {
      const session = await authService.getCurrentSession();
      if (!session) {
        Alert.alert("Error", "Please ensure you're logged in");
        return;
      }

      const sampleRecipes = [
        {
          name: "Test Adobo",
          category: "Lutong-Ulam",
          ingredients: ["Pork", "Soy Sauce", "Vinegar", "Garlic", "Black Pepper"],
          instructions: ["Marinate pork", "Cook in pan", "Simmer until tender"],
          image: "crispypata.png",
          cookingTime: "45 mins",
          servings: 4
        },
        {
          name: "Test Pancit",
          category: "Merienda",
          ingredients: ["Noodles", "Vegetables", "Chicken", "Soy Sauce"],
          instructions: ["Prepare noodles", "Stir fry vegetables", "Mix all ingredients"],
          image: "lumpianggulay.png",
          cookingTime: "30 mins",
          servings: 6
        },
        {
          name: "Test Juice",
          category: "Maiinom",
          ingredients: ["Mango", "Sugar", "Water", "Ice"],
          instructions: ["Blend mango", "Add sugar", "Mix with water", "Add ice"],
          image: "mango.png",
          cookingTime: "5 mins",
          servings: 2
        }
      ];

      for (const recipe of sampleRecipes) {
        await databaseService.createRecipe(recipe);
      }

      Alert.alert("Success", "Test recipes created successfully!");
    } catch (error) {
      console.error("Failed to create test recipes:", error);
      Alert.alert("Error", "Failed to create test recipes");
    }
  };

  const updateLastRecipe = async () => {
    try {
      const recipes = await databaseService.getUserRecipes();
      if (recipes.length === 0) {
        Alert.alert("Error", "No recipes found to update");
        return;
      }

      const lastRecipe = recipes[recipes.length - 1];
      const updatedRecipe = {
        ...lastRecipe,
        name: `${lastRecipe.name} (Updated)`,
        cookingTime: "60 mins",
      };

      await databaseService.updateRecipe(lastRecipe.$id, updatedRecipe);
      Alert.alert("Success", "Last recipe updated successfully!");
    } catch (error) {
      console.error("Failed to update recipe:", error);
      Alert.alert("Error", "Failed to update recipe");
    }
  };

  const deleteLastRecipe = async () => {
    try {
      const recipes = await databaseService.getUserRecipes();
      if (recipes.length === 0) {
        Alert.alert("Error", "No recipes found to delete");
        return;
      }

      const lastRecipe = recipes[recipes.length - 1];
      await databaseService.deleteRecipe(lastRecipe.$id);
      Alert.alert("Success", "Last recipe deleted successfully!");
    } catch (error) {
      console.error("Failed to delete recipe:", error);
      Alert.alert("Error", "Failed to delete recipe");
    }
  };

  const listAllRecipes = async () => {
    try {
      const recipes = await databaseService.getUserRecipes();
      const recipeCount = recipes.length;
      const recipeNames = recipes.map(r => r.name).join('\n');
      
      Alert.alert(
        "Current Recipes",
        `Total: ${recipeCount}\n\nRecipes:\n${recipeNames}`,
        [{ text: "OK" }],
        { textAlign: 'left' }
      );
    } catch (error) {
      console.error("Failed to list recipes:", error);
      Alert.alert("Error", "Failed to list recipes");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Appwrite Database Test</Text>
        
        <View style={styles.buttonGroup}>
          <Pressable
            style={[styles.button, { backgroundColor: '#4CAF50' }]}
            onPress={createSampleRecipes}
          >
            <Text style={styles.buttonText}>Create Test Recipes</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: '#2196F3' }]}
            onPress={listAllRecipes}
          >
            <Text style={styles.buttonText}>List All Recipes</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: '#FF9800' }]}
            onPress={updateLastRecipe}
          >
            <Text style={styles.buttonText}>Update Last Recipe</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: '#f44336' }]}
            onPress={deleteLastRecipe}
          >
            <Text style={styles.buttonText}>Delete Last Recipe</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: '#607D8B' }]}
            onPress={() => navigation.navigate('OwnRecipes')}
          >
            <Text style={styles.buttonText}>View Own Recipes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  buttonGroup: {
    gap: 15,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AppwriteTestScreen; 