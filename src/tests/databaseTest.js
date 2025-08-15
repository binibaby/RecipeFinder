import { authService } from '../appwrite/authService.js';
import { databaseService } from '../appwrite/databaseService.js';

const testDatabaseOperations = async () => {
    try {
        console.log('🔄 Starting Database Operations Test...');

        // Ensure we have a session
        const session = await authService.getCurrentSession();
        if (!session) {
            await authService.createAnonymousSession();
        }

        // 1. CREATE test recipes
        console.log('\n📝 Test 1: Creating test recipes...');
        
        const recipes = [
            {
                name: 'Classic Adobo',
                ingredients: ['pork belly', 'soy sauce', 'vinegar', 'garlic', 'black pepper', 'bay leaves'],
                category: 'Lutong-Ulam',
                description: 'Traditional Filipino adobo with tender pork belly in a savory-tangy sauce',
                time: '45 minutes',
                difficulty: 'Medium',
                calories: '450',
                rating: '4.8',
                image: ''
            },
            {
                name: 'Chicken Adobo',
                ingredients: ['chicken thighs', 'soy sauce', 'vinegar', 'garlic', 'black pepper', 'bay leaves'],
                category: 'Lutong-Ulam',
                description: 'Classic chicken adobo cooked in vinegar, soy sauce, and garlic',
                time: '40 minutes',
                difficulty: 'Easy',
                calories: '350',
                rating: '4.7',
                image: ''
            },
            {
                name: 'Sinigang na Baboy',
                ingredients: ['pork ribs', 'tamarind', 'tomatoes', 'eggplant', 'string beans', 'gabi'],
                category: 'Lutong-Ulam',
                description: 'Sour and savory Filipino soup with tender pork and vegetables',
                time: '50 minutes',
                difficulty: 'Medium',
                calories: '380',
                rating: '4.6',
                image: ''
            }
        ];

        for (const recipe of recipes) {
            const createdRecipe = await databaseService.createRecipe(recipe);
            console.log('✅ Recipe created:', createdRecipe.name);
        }

        // 2. READ operations
        console.log('\n📝 Test 2: Reading recipes...');
        
        // Get all recipes
        const allRecipes = await databaseService.getAllRecipes();
        console.log('✅ All recipes count:', allRecipes.length);
        console.log('✅ Recipes in database:', allRecipes.map(recipe => recipe.name).join(', '));

        // Get recipes by category
        const categoryRecipes = await databaseService.getRecipesByCategory('Lutong-Ulam');
        console.log('✅ Lutong-Ulam recipes count:', categoryRecipes.length);

        // 3. UPDATE operation test
        console.log('\n📝 Test 3: Updating first recipe...');
        const firstRecipe = allRecipes[0];
        const updateData = {
            time: '55 minutes',
            description: 'Updated: Traditional Filipino adobo with tender pork belly in a rich savory-tangy sauce'
        };
        const updatedRecipe = await databaseService.updateRecipe(firstRecipe.$id, updateData);
        console.log('✅ Recipe updated:', updatedRecipe.name);

        console.log('\n✅ All operations completed successfully!');
        console.log('\n💡 You can now see these recipes in your app and delete them manually when needed.');
    } catch (error) {
        console.error('\n❌ Test failed:', error);
        console.error('Error details:', JSON.stringify(error, null, 2));
    }
};

export default testDatabaseOperations; 