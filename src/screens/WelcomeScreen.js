import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/welcome.png")}
          style={styles.image}
        />
      </View>
      
      <View style={styles.textButtonContainer}>
        <Text style={styles.title}>Pinoy Food, Always Good</Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('RecipeList')}
        >
          <Text style={styles.buttonText}>Let's Go</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.testButton]}
          onPress={() => navigation.navigate('Test')}
        >
          <Text style={styles.buttonText}>Test Database</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 20, 
  },
  imageContainer: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    marginBottom: 20, 
  },
  image: {
    width: 370,
    height: 370, 
  },
  textButtonContainer: {
    justifyContent: "center", 
    alignItems: "center",
    marginBottom: 60,
    width: "78%",
  },
  title: {
    fontWeight: "bold",
    color: "#3c444c",
    fontSize: 25,
    marginBottom: 20, 
  },
  button: {
    backgroundColor: "#f96", 
    borderRadius: 18,
    paddingVertical: 18,
    width: "70%",
    alignItems: "center",
    marginBottom: 10,
  },
  testButton: {
    backgroundColor: "#4CAF50",
    marginTop: 10,
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#fff", 
  },
});

export default WelcomeScreen;
