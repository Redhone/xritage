import { StyleSheet, View, TouchableOpacity, StatusBar, Image, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { useState } from 'react';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ParallaxScrollView from '@/components/ParallaxScrollView';

// Import local images
const museumThumbnail = require('@/assets/images/part-one.jpg');
const gardenThumbnail = require('@/assets/images/garden.jpg');
const absidesThumbnail = require('@/assets/images/absides.jpg');
const roomsThumbnail = require('@/assets/images/rooms.jpg');

const vrTours = [
  {
    id: 1,
    title: "Main Entry",
    url: "https://part-one-msm.netlify.app/",
    chromeUrl: "https://part-one-msm.netlify.app/",
    description: "Explore a beautiful ancient building in VR , move between diffrent rooms and spaces",
    thumbnail: museumThumbnail
  },
  {
    id: 2,
    title: "The Garden",
    url: "https://jardin-msm.netlify.app/",
    chromeUrl: "https://jardin-msm.netlify.app/",
    description: "Have a look on this stunning beautiful roman garden.",
    thumbnail: gardenThumbnail
  },
  {
    id: 3,
    title: "Absides",
    url: "https://absides-msm.netlify.app/",
    chromeUrl: "https://absides-msm.netlify.app/",
    description: "Explore these ancient crafts made by a great old civilization.",
    thumbnail: absidesThumbnail
  },
  {
    id: 4,
    title: "Rooms",
    url: "https://cote-de-p.netlify.app/",
    chromeUrl: "https://cote-de-p.netlify.app/",
    description: "Walk through diffrent rooms and spaces of this building in VR.",
    thumbnail: roomsThumbnail
  }
];

export default function TabTwoScreen() {
  const [selectedTour, setSelectedTour] = useState<number | null>(null);

  const openInChrome = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  if (selectedTour) {
    const tour = vrTours.find(t => t.id === selectedTour);
    return (
      <View style={styles.fullscreenContainer}>
        <StatusBar hidden />
        <WebView 
          source={{ uri: tour?.url || '' }}
          style={styles.fullscreenWebview}
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
        />
        <View style={styles.fullscreenButtons}>
          <TouchableOpacity 
            style={[styles.fullscreenButton, styles.backButton]}
            onPress={() => setSelectedTour(null)}
          >
            <ThemedText style={styles.buttonText}>← Back to Tours</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.fullscreenButton, styles.chromeButton]}
            onPress={() => openInChrome(tour?.chromeUrl || '')}
          >
            <ThemedText style={styles.buttonText}>Open in Chrome</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
          <Image
            source={require('@/assets/images/vr-tour.jpg')} // Replace with your museum image
            style={styles.headerImage}
            contentFit="cover"
          />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Immersive VR Experiences</ThemedText>
      </ThemedView>
      
      <ThemedText style={styles.subtitle}>
        Select a tour to begin your virtual adventure
      </ThemedText>

      <View style={styles.toursContainer}>
        {vrTours.map((tour) => (
          <View key={tour.id} style={styles.tourCard}>
            <Image 
              source={tour.thumbnail}
              style={styles.tourThumbnail}
              resizeMode="cover"
            />
            <View style={styles.tourContent}>
              <ThemedText type="defaultSemiBold" style={styles.tourTitle}>
                {tour.title}
              </ThemedText>
              
              <ThemedText style={styles.tourDescription}>
                {tour.description}
              </ThemedText>
              
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.viewButton]}
                  onPress={() => setSelectedTour(tour.id)}
                >
                  <ThemedText style={styles.buttonText}>View in App</ThemedText>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.actionButton, styles.chromeButton]}
                  onPress={() => openInChrome(tour.chromeUrl)}
                >
                  <ThemedText style={styles.buttonText}>Open in Chrome</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      <ThemedView style={styles.noteBox}>
        <ThemedText type="defaultSemiBold" style={styles.noteTitle}>
          For the Best VR Experience:
        </ThemedText>
        <ThemedText style={styles.noteText}>
          For full VR mode with split-screen (Cardboard/Gear VR support), please use the Chrome browser. 
          The in-app viewer provides a preview with basic 360° viewing capabilities.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 250,
    width: '100%',
  },
  fullscreenContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  fullscreenWebview: {
    flex: 1,
  },
  fullscreenButtons: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fullscreenButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  backButton: {
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  chromeButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  titleContainer: {
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  subtitle: {
    marginBottom: 25,
    paddingHorizontal: 20,
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
  },
  toursContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  tourCard: {
    marginBottom: 25,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  tourThumbnail: {
    width: '100%',
    height: 200,
  },
  tourContent: {
    padding: 20,
  },
  tourTitle: {
    fontSize: 20,
    marginBottom: 10,
    color: '#333',
  },
  tourDescription: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  actionButton: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  viewButton: {
    backgroundColor: '#007AFF',
  },
  chromeButton: {
    backgroundColor: '#4CAF50',
  },
  noteBox: {
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 18,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  noteTitle: {
    marginBottom: 10,
    color: '#212529',
    fontSize: 16,
  },
  noteText: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 22,
  },
});