import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    Alert,
    Button,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { sqliteService } from '../services/sqliteService';

const AddRecipeScreen = ({ navigation, route }) => {
  const editingItem = route.params?.item;
  const [userId] = useState('test-user'); // For testing purposes

  const [recipe, setRecipe] = useState({
    id: editingItem?.id || null,
    name: editingItem?.name || '',
    category: editingItem?.category || 'Lutong-Ulam',
    ingredients: editingItem?.ingredients || [],
    rating: editingItem?.rating || '',
    description: editingItem?.description || '',
    time: editingItem?.time || '',
    difficulty: editingItem?.difficulty || '',
    calories: editingItem?.calories || '',
    image: editingItem?.image || null,
  });

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please allow media access to pick an image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setRecipe({ ...recipe, image: { uri: result.assets[0].uri } });
    }
  };

  const handleSave = async () => {
    try {
      const recipeData = {
        ...recipe,
        userId: userId
      };

      if (editingItem) {
        // Edit mode: update recipe
        await sqliteService.updateRecipe(editingItem.id, recipeData);
        Alert.alert('Success', `Changes saved for "${recipe.name}"`);
      } else {
        // New recipe: create new entry
        await sqliteService.createRecipe(recipeData);
        Alert.alert('Success', 'Recipe successfully added!');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save the recipe');
      console.error('Error saving recipe:', error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Image
          source={require('../../assets/icons/arrowww.png')}
          style={styles.backIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>
          {editingItem ? 'Edit Recipe' : 'Add New Recipe'}
        </Text>

        <TextInput
          placeholder="Recipe Name"
          value={recipe.name}
          onChangeText={(text) => setRecipe({ ...recipe, name: text })}
          style={styles.input}
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={recipe.category}
            onValueChange={(itemValue) => setRecipe({ ...recipe, category: itemValue })}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            <Picker.Item label="Lutong-Ulam" value="Lutong-Ulam" />
            <Picker.Item label="Merienda" value="Merienda" />
            <Picker.Item label="Maiinom" value="Maiinom" />
          </Picker>
        </View>

        <TextInput
          placeholder="Description"
          value={recipe.description}
          onChangeText={(text) => setRecipe({ ...recipe, description: text })}
          style={[styles.input, styles.textarea]}
          multiline
        />

        <TextInput
          placeholder="Time (in minutes)"
          keyboardType="numeric"
          value={recipe.time}
          onChangeText={(text) => setRecipe({ ...recipe, time: text })}
          style={styles.input}
        />

        <TextInput
          placeholder="Difficulty"
          value={recipe.difficulty}
          onChangeText={(text) => setRecipe({ ...recipe, difficulty: text })}
          style={styles.input}
        />

        <TextInput
          placeholder="Calories"
          keyboardType="numeric"
          value={recipe.calories}
          onChangeText={(text) => setRecipe({ ...recipe, calories: text })}
          style={styles.input}
        />

        <TextInput
          placeholder="Rating (1-5)"
          keyboardType="numeric"
          value={recipe.rating}
          onChangeText={(text) => setRecipe({ ...recipe, rating: text })}
          style={styles.input}
        />

        <TextInput
          placeholder="Ingredients (comma-separated)"
          value={recipe.ingredients.join(', ')}
          onChangeText={(text) =>
            setRecipe({
              ...recipe,
              ingredients: text.split(',').map((item) => item.trim()),
            })
          }
          style={styles.input}
        />

        <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
          <Text style={styles.imagePickerText}>
            {recipe.image ? 'Change Image' : 'Pick an Image'}
          </Text>
        </TouchableOpacity>

        {recipe.image && <Image source={{ uri: recipe.image.uri }} style={styles.image} />}

        <View style={styles.saveButtonWrapper}>
          <Button
            title={editingItem ? 'Save Changes' : 'Save Recipe'}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 25, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#f8f8f8',
  },
  textarea: { height: 100 },
  label: { 
    fontSize: 16, 
    marginBottom: 8, 
    fontWeight: '500' 
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#f8f8f8',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  picker: { 
    height: 100,
    width: '100%',
    textAlign: 'center',
    marginTop: Platform.OS === 'ios' ? -110 : -40,
  },
  pickerItem: {
    textAlign: 'center',
    fontSize: 16,
  },
  imagePicker: {
    backgroundColor: '#f57c00',
    padding: 12,
    marginVertical: 16,
    alignItems: 'center',
    borderRadius: 8,
  },
  imagePickerText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  image: { width: '100%', height: 200, borderRadius: 8 },
  saveButtonWrapper: { marginTop: 2 },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 10,
    padding: 10,
    borderRadius: 20,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginTop: 45,
  },
});

export default AddRecipeScreen;
