import React, { useContext } from "react";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { FavoritesContext } from "../contexts/FavoritesContext";

const RecipeDetailsScreen = ({ navigation, route }) => {
  const { item } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((favItem) => favItem.name === item.name);

  const handleFavoritePress = () => {
    toggleFavorite(item);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image
            source={require("../../assets/icons/arrowww.png")}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton} onPress={handleFavoritePress}>
          <Image
            source={
              isFavorite
                ? require("../../assets/icons/heart.png")
                : require("../../assets/icons/love.png")
            }
            style={styles.backIcon}
          />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.detailsWrapper}>
        <View style={styles.imageWrapper}>
          <Image
            source={typeof item.image === 'string' ? { uri: item.image } : item.image}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.recipeName}>{item.name}</Text>
        <Text style={styles.recipeDescription}>{item.description}</Text>

        <View style={styles.extraDetailsContainer}>
          <View style={styles.detailBox}>
            <Image
              source={require("../../assets/icons/clock.png")}
              style={styles.detailIcon}
            />
            <Text style={styles.detailLabel}>{item.time} </Text>
          </View>

          <View style={[styles.detailBox, { backgroundColor: "rgba(135,206,235,0.8)" }]}>
            <Image
              source={require("../../assets/icons/difficulty.png")}
              style={styles.detailIcon}
            />
            <Text style={styles.detailLabel}>{item.difficulty}</Text>
          </View>

          <View style={[styles.detailBox, { backgroundColor: "rgba(255,165,0,0.48)" }]}>
            <Image
              source={require("../../assets/icons/calories.png")}
              style={styles.detailIcon}
            />
            <Text style={styles.detailLabel}>{item.calories}</Text>
          </View>
        </View>

        <View style={{ alignSelf: "flex-start", marginVertical: 22 }}>
          <Text style={styles.ingredientsTitle}>Ingredients:</Text>
          {item.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <View style={styles.bulletPoint}></View>
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default RecipeDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f96",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  favoriteButton: {
    padding: 10,
  },
  detailsWrapper: {
    flexGrow: 1,
    marginTop: 190,
    backgroundColor: "#fff",
    borderTopLeftRadius: 56,
    borderTopRightRadius: 56,
    alignItems: "center",
    paddingTop: 160,
  },
  imageWrapper: {
    height: 300,
    width: 300,
    position: "absolute",
    top: -150,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  recipeName: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    paddingHorizontal: 16,
  },
  recipeDescription: {
    fontSize: 18,
    marginVertical: 16,
    color: "#555",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  extraDetailsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 16,
    paddingHorizontal: 20,
  },
  detailBox: {
    backgroundColor: "#eee",
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
  },
  detailIcon: {
    width: 32,
    height: 32,
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: "400",
    textAlign: "center",
  },
  ingredientsTitle: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 6,
    marginLeft: 20,
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
    marginLeft: 20,
  },
  bulletPoint: {
    backgroundColor: "red",
    height: 10,
    width: 10,
    borderRadius: 50,
    marginRight: 15,
  },
  ingredientText: {
    fontSize: 18,
    color: "#555",
  },
});
