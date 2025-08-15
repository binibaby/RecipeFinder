import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CreateRecipeScreen from "../screens/AddRecipeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import OwnRecipeScreen from "../screens/OwnRecipeScreen";
import RecipeDetailsScreen from "../screens/RecipeDetailsScreen";
import RecipeListScreen from "../screens/RecipeListScreen";

import WelcomeScreen from "../screens/WelcomeScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="RecipeList" component={RecipeListScreen} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetailsScreen} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} />
        <Stack.Screen name="AddRecipe" component={CreateRecipeScreen} />
        <Stack.Screen name="OwnRecipes" component={OwnRecipeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator; // This is the correct export for AppNavigator
