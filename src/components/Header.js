import { FontAwesome } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Header = ({ headerText, headerIcon }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{headerText}</Text>
      <FontAwesome name={headerIcon} size={24} color="#f96" />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: "700"
  },
});
