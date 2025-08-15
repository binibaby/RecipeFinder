import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors } from "../Constant";

const RecipeCard = ({ recipeList }) => {
  const navigation = useNavigation();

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
    <View>
      <FlatList
        data={recipeList}
        numColumns={2}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate("RecipeDetail", { item: item })}
            style={[styles.card, { backgroundColor: colors.COLOR_LIGHT }]}
          >
            <Image
              source={getImageSource(item.image)}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.recipeName}>{item.name}</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>{item.time}</Text>
              <Text style={styles.dot}>|</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.infoText}>{item.rating}</Text>
                <FontAwesome
                  name="star"
                  size={16}
                  color={colors.COLOR_PRIMARY}
                  style={styles.starIcon}
                />
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 15,
    marginVertical: 16,
    marginHorizontal: 8,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 7,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 110,
    marginBottom: 14,
    borderRadius: 8,
  },
  recipeName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    fontSize: 14,
    color: "#555",
  },
  dot: {
    marginHorizontal: 6,
    fontSize: 14,
    color: "#999",
  },
  starIcon: {
    marginLeft: 4,
  },
});

export default RecipeCard;
