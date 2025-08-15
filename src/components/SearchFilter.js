import { FontAwesome } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

const SearchFilter = ({ icon, placeholder, value, onChangeText }) => {
  return (
    <View style={styles.container}>
      
      <FontAwesome name={icon} size={24} color="#f96" style={styles.icon} />
      
      
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        value={value} // Controlled value
        onChangeText={onChangeText} 
      />
    </View>
  );
};

export default SearchFilter;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flexDirection: "row",
    paddingVertical: 16,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginVertical: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 7,
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
});
