import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

// Create a context for favorites
export const FavoritesContext = createContext();

// FavoritesProvider to manage the state and provide context
export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from AsyncStorage when the app starts
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const savedFavorites = await AsyncStorage.getItem("favorites");
        if (savedFavorites) {
          setFavorites(JSON.parse(savedFavorites)); // Parse the stringified data
        }
      } catch (error) {
        console.error("Error loading favorites:", error);
      }
    };

    loadFavorites();
  }, []);

  // Save the favorites to AsyncStorage whenever it changes
  useEffect(() => {
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem("favorites", JSON.stringify(favorites)); // Stringify the data before saving
      } catch (error) {
        console.error("Error saving favorites:", error);
      }
    };

    saveFavorites();
  }, [favorites]);

  // Add a recipe to favorites
  const addToFavorites = (recipe) => {
    if (!favorites.some((item) => item.id === recipe.id)) {
      setFavorites((prev) => [...prev, recipe]);
    }
  };

  // Remove a recipe from favorites
  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  // Toggle the favorite status of a recipe
  const toggleFavorite = (recipe) => {
    const exists = favorites.some((item) => item.id === recipe.id);
    exists ? removeFromFavorites(recipe.id) : addToFavorites(recipe);
  };

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      favorites,
      addToFavorites,
      removeFromFavorites,
      toggleFavorite,
    }),
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook to use favorites context in any component
export const useFavorites = () => useContext(FavoritesContext);
