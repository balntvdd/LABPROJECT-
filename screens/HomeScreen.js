import React from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView, Image, ScrollView, TouchableOpacity } from 'react-native';

const HomeScreen = ({ route, navigation }) => {
  // Get the 'name' parameter from the navigation route
  const { name } = route.params;

  const handleGoBack = () => {
    // Go back to the previous screen in the stack (LoginScreen)
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: '[https://placehold.co/600x200/4a90e2/ffffff?text=University+Banner](https://placehold.co/600x200/4a90e2/ffffff?text=University+Banner)' }}
            style={styles.banner}
            resizeMode="cover"
          />
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>Welcome Home!</Text>
          <Text style={styles.welcomeMessage}>
            Hello, {name || 'User'}! This is your home screen.
          </Text>
          <Text style={styles.description}>
            This screen demonstrates the use of a `ScrollView` and a banner image. You can add more content here.
          </Text>
          <TouchableOpacity style={styles.button} onPress={handleGoBack}>
            <Text style={styles.buttonText}>Go Back to Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  scrollViewContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 20,
  },
  bannerContainer: {
    width: '100%',
    marginBottom: 20,
  },
  banner: {
    width: '100%',
    height: 180,
  },
  content: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  welcomeMessage: {
    fontSize: 20,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#777',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#e74c3c',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;