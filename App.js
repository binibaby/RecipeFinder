import * as FileSystem from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { FavoritesProvider } from "./src/contexts/FavoritesContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    const initDatabase = async () => {
      try {
        // Ensure required modules are available
        if (!FileSystem.documentDirectory) {
          throw new Error('FileSystem module not loaded');
        }

        // Create database directory if it doesn't exist
        const dbDirectory = `${FileSystem.documentDirectory}SQLite`;
        const dbDirectoryInfo = await FileSystem.getInfoAsync(dbDirectory);
        if (!dbDirectoryInfo.exists) {
          await FileSystem.makeDirectoryAsync(dbDirectory);
        }

        // Database path
        const dbPath = `${dbDirectory}/recipe_finder.db`;
        
        // Initialize database
        const db = SQLite.openDatabase('recipe_finder.db');
        
        // Test database connection
        await new Promise((resolve, reject) => {
          db.transaction(
            tx => {
              tx.executeSql('SELECT 1', [], (_, result) => {
                console.log('Database connection test successful');
                resolve(result);
              });
            },
            error => {
              console.error('Transaction error:', error);
              reject(error);
            },
            () => {
              console.log('Transaction completed successfully');
              resolve();
            }
          );
        });

        setIsDbReady(true);
      } catch (error) {
        console.error('Database initialization error:', error);
        Alert.alert(
          'Database Error',
          'Failed to initialize the database. Please ensure you have the latest version of the app.'
        );
      }
    };

    initDatabase();
  }, []);

  if (!isDbReady) {
    // You might want to show a loading screen here
    return (
      <View style={styles.container}>
        <Text>Loading database...</Text>
      </View>
    );
  }

  return (
    <FavoritesProvider>
      <View style={styles.container}>
        <AppNavigator />
        <StatusBar style="auto" />
      </View>
    </FavoritesProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: 'center',
    alignItems: 'center',
  },
});
