import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#d4af37', dark: '#1a1a1a' }} // Gold and dark theme
      headerImage={
        <Image
          source={require('@/assets/images/cover.jpg')} // Replace with your museum image
          style={styles.headerImage}
          contentFit="cover"
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">XRITAGE</ThemedText>
        <ThemedText style={styles.subtitle}>
          Explore Ancient Artifacts in Augmented Reality
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.descriptionContainer}>
        <ThemedText>
          Discover museum artifacts like never before. XRITAGE brings ancient crafts to life through AR reconstructions and AI-powered historical predictions.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.featureCard}>
        <Image
          source={require('@/assets/images/augmented-reality.jpg')} // Replace with your AR preview image
          style={styles.featureImage}
          contentFit="cover"
        />
        <ThemedView style={styles.featureTextContainer}>
          <ThemedText type="subtitle">AR Museum</ThemedText>
          <ThemedText style={styles.featureDescription}>
            View artifacts in your space with augmented reality. See AI-reconstructed versions showing how they looked centuries ago.
          </ThemedText>
          <Link href="/(tabs)/armode" asChild>
            <TouchableOpacity style={styles.button}>
              <ThemedText style={styles.buttonText}>Explore AR</ThemedText>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </Link>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.featureCard}>
        <Image
          source={require('@/assets/images/virtual-reality.jpg')} // Replace with your VR preview image
          style={styles.featureImage}
          contentFit="cover"
        />
        <ThemedView style={styles.featureTextContainer}>
          <ThemedText type="subtitle">VR Time Travel</ThemedText>
          <ThemedText style={styles.featureDescription}>
            Immerse yourself in historical environments. Our VR tours reconstruct ancient settings where these artifacts were originally used.
          </ThemedText>
          <Link href="/(tabs)/vrmode" asChild>
            <TouchableOpacity style={styles.button}>
              <ThemedText style={styles.buttonText}>Start VR Tour</ThemedText>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </Link>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.aboutSection}>
        <ThemedText type="subtitle">About XRITAGE</ThemedText>
        <ThemedText>
          XRITAGE main goal is to show users how some ancient craft's looked like before the time damaged them using AI to reconstruct and predict .
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.8,
  },
  descriptionContainer: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  headerImage: {
    height: 250,
    width: '100%',
  },
  featureCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  featureImage: {
    height: 180,
    width: '100%',
  },
  featureTextContainer: {
    padding: 16,
  },
  featureDescription: {
    marginVertical: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d4af37', // Gold color
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 8,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  aboutSection: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
});