import * as SQLite from 'expo-sqlite';

class SQLiteService {
  constructor() {
    this.db = null;
    this.initPromise = this.initialize();
  }

  async initialize() {
    try {
      // Ensure the SQLite module is loaded
      if (!SQLite.openDatabase) {
        throw new Error('SQLite module not loaded properly');
      }

      this.db = SQLite.openDatabase('recipe_finder.db');
      await this.initDatabase();
      return true;
    } catch (error) {
      console.error('SQLite initialization error:', error);
      throw error;
    }
  }

  async ensureInitialized() {
    if (!this.db) {
      await this.initPromise;
    }
  }

  async initDatabase() {
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        // Create recipes table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS recipes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            ingredients TEXT NOT NULL,
            description TEXT NOT NULL,
            image TEXT,
            time TEXT,
            difficulty TEXT,
            calories TEXT,
            rating TEXT,
            userId TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )`,
          [],
          () => {
            // Create favorites table
            tx.executeSql(
              `CREATE TABLE IF NOT EXISTS favorites (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                recipeId INTEGER NOT NULL,
                userId TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (recipeId) REFERENCES recipes(id) ON DELETE CASCADE
              )`,
              [],
              () => resolve(),
              (_, error) => reject(error)
            );
          },
          (_, error) => reject(error)
        );
      });
    });
  }

  // Recipe CRUD operations
  async createRecipe(recipe) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          `INSERT INTO recipes (name, category, ingredients, description, image, time, difficulty, calories, rating, userId)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            recipe.name,
            recipe.category,
            JSON.stringify(recipe.ingredients),
            recipe.description,
            recipe.image,
            recipe.time,
            recipe.difficulty,
            recipe.calories,
            recipe.rating,
            recipe.userId
          ],
          (_, { insertId }) => resolve({ ...recipe, id: insertId }),
          (_, error) => reject(error)
        );
      });
    });
  }

  async getAllRecipes() {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM recipes ORDER BY created_at DESC',
          [],
          (_, { rows: { _array } }) => {
            const recipes = _array.map(row => ({
              ...row,
              ingredients: JSON.parse(row.ingredients)
            }));
            resolve(recipes);
          },
          (_, error) => reject(error)
        );
      });
    });
  }

  async updateRecipe(id, recipe) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          `UPDATE recipes 
           SET name=?, category=?, ingredients=?, description=?, image=?, 
               time=?, difficulty=?, calories=?, rating=?
           WHERE id=?`,
          [
            recipe.name,
            recipe.category,
            JSON.stringify(recipe.ingredients),
            recipe.description,
            recipe.image,
            recipe.time,
            recipe.difficulty,
            recipe.calories,
            recipe.rating,
            id
          ],
          () => resolve({ ...recipe, id }),
          (_, error) => reject(error)
        );
      });
    });
  }

  async deleteRecipe(id) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          'DELETE FROM recipes WHERE id = ?',
          [id],
          () => resolve(true),
          (_, error) => reject(error)
        );
      });
    });
  }

  // Favorites operations
  async addFavorite(recipeId, userId) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          'INSERT INTO favorites (recipeId, userId) VALUES (?, ?)',
          [recipeId, userId],
          (_, { insertId }) => resolve({ id: insertId, recipeId, userId }),
          (_, error) => reject(error)
        );
      });
    });
  }

  async getFavorites(userId = null) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        const query = userId 
          ? 'SELECT * FROM favorites WHERE userId = ?' 
          : 'SELECT * FROM favorites';
        const params = userId ? [userId] : [];
        
        tx.executeSql(
          query,
          params,
          (_, { rows: { _array } }) => resolve(_array),
          (_, error) => reject(error)
        );
      });
    });
  }

  async removeFavorite(id) {
    await this.ensureInitialized();
    return new Promise((resolve, reject) => {
      this.db.transaction(tx => {
        tx.executeSql(
          'DELETE FROM favorites WHERE id = ?',
          [id],
          () => resolve(true),
          (_, error) => reject(error)
        );
      });
    });
  }
}

export const sqliteService = new SQLiteService(); 