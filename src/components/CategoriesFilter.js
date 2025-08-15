import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { categories, colors } from '../Constant';

const CategoriesFilter = ({ selectedCategory, onCategorySelect }) => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category, index) => {
          const isSelected = selectedCategory === category.category;
          return (
            <Pressable
              key={index}
              onPress={() => onCategorySelect(category.category)}
              style={[
                styles.categoryContainer,
                {
                  backgroundColor: isSelected
                    ? colors.COLOR_PRIMARY
                    : colors.COLOR_DARK_ALT,
                  marginRight: 36,
                },
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: isSelected ? colors.COLOR_LIGHT : colors.COLOR_DARK,
                  },
                ]}
              >
                {category.category}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CategoriesFilter;

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    marginBottom: 20,
  },
  categoryContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    fontWeight: 'bold',  
    fontSize: 15,        
  },
});
