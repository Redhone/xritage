import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#1E3A8A', dark: '#0F172A' }}
      headerImage={
        <Image
          source={require('@/assets/images/tutorial.jpg')}
          style={styles.headerImage}
          contentFit="cover"
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">AR/VR Experience Guide</ThemedText>
      </ThemedView>
      
      <ThemedText style={styles.introText}>
        Follow these steps to explore ancient artifacts in augmented reality
      </ThemedText>

      {/* Step 1: Camera Permission */}
      <Collapsible 
        title="Step 1: Allow Camera Access" 
        icon="camera-outline"
      >
        <Image
          source={require('@/assets/images/allow.jpg')}
          style={styles.tutorialImage}
          contentFit="contain"
        />
        <ThemedText style={styles.stepDescription}>
          When you first open AR mode, you'll need to grant camera permissions:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Tap 'Allow' when prompted</ThemedText>
          <ThemedText>- If you accidentally denied, go to your device settings</ThemedText>
          <ThemedText>- Find ArtLens in the app list and enable camera access</ThemedText>
        </ThemedView>
      </Collapsible>

      {/* Step 2: AR Marker */}
      <Collapsible 
        title="Step 2: Download the AR Marker" 
        icon="qr-code-outline"
      >
        <Image
          source={require('@/assets/images/marker-tut.jpg')}
          style={styles.tutorialImage}
          contentFit="contain"
        />
        <ThemedText style={styles.stepDescription}>
          Our AR experience uses a special marker to anchor the artifacts:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Print the marker or display it on another device</ThemedText>
          <ThemedText>- Place it on a flat, well-lit surface</ThemedText>
          <ThemedText>- Keep it visible to your camera at all times</ThemedText>
        </ThemedView>
        <ExternalLink href="https://drive.google.com/file/d/1ZfQOWa-pBbCDd5al85m4WJla2UlGINe7/view?usp=sharing">
          <ThemedView style={styles.downloadButton}>
            <Ionicons name="download-outline" size={20} color="#1E3A8A" />
            <ThemedText type="defaultSemiBold" style={styles.downloadButtonText}>
              Download AR Marker
            </ThemedText>
          </ThemedView>
        </ExternalLink>
      </Collapsible>

      {/* Step 3: Viewing Models */}
      <Collapsible 
        title="Step 3: Explore Artifacts" 
        icon="cube-outline"
      >
        <Image
          source={require('@/assets/images/primary.jpg')}
          style={styles.tutorialImage}
          contentFit="contain"
        />
        <ThemedText style={styles.stepDescription}>
          Once the marker is detected, you can interact with artifacts:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Point your camera at the marker</ThemedText>
          <ThemedText>- Artifacts will appear in 3D space</ThemedText>
          <ThemedText>- Pinch to zoom, drag to rotate the model</ThemedText>
        </ThemedView>
      </Collapsible>

      {/* Step 4: Alternate Models */}
      <Collapsible 
        title="Step 4: Toggle Historical Reconstruction" 
        icon="swap-horizontal-outline"
      >
        <Image
          source={require('@/assets/images/alternate.jpg')}
          style={styles.tutorialImage}
          contentFit="contain"
        />
        <ThemedText style={styles.stepDescription}>
          Each artifact has an AI-reconstructed version showing its original appearance:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Tap the 'History' button to toggle views</ThemedText>
          <ThemedText>- Compare the current state with our reconstruction</ThemedText>
          <ThemedText>- Read about the reconstruction process in the info panel</ThemedText>
        </ThemedView>
      </Collapsible>

      {/* Step 5: Multilingual Info */}
      <Collapsible 
        title="Step 5: Multilingual Information" 
        icon="language-outline"
      >
{/*         <Image
          source={require('@/assets/images/react-logo.png')}
          style={styles.tutorialImage}
          contentFit="contain"
        /> */}
        <ThemedText style={styles.stepDescription}>
          Learn about each artifact in your preferred language:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Tap the 'Info' button on any artifact</ThemedText>
          <ThemedText>- Use the language selector to switch between:</ThemedText>
          <ThemedView style={styles.languageList}>
            <ThemedText>  • Latin (historical context)</ThemedText>
            <ThemedText>  • Arabic (regional perspective)</ThemedText>
            <ThemedText>  • French (detailed analysis)</ThemedText>
          </ThemedView>
        </ThemedView>
      </Collapsible>

      <ThemedView style={styles.tipContainer}>
        <Ionicons name="bulb-outline" size={24} color="#D97706" />
        <ThemedText style={styles.tipText}>
          Pro Tip: For best results, use AR mode in a well-lit area and avoid reflective surfaces.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.sectionDivider} />
      
      <ThemedText style={styles.sectionHeader}>Virtual Reality (VR) Museum Tour</ThemedText>
      <ThemedText style={styles.introText}>
        Explore our museum building with simple gaze-based navigation
      </ThemedText>

      {/* VR Step 1: Entering VR */}
      <Collapsible 
        title="Step 1: Starting the VR Tour" 
        icon="videocam-outline"
      >
        <ThemedText style={styles.stepDescription}>
          To enter the VR museum:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Click at VR tour in our home screen</ThemedText>
          <ThemedText>- select which area you want to visit and click at view in app </ThemedText>
          <ThemedText>- for better vr experience and using headsets or cardboard headsets open in chrome</ThemedText>
        </ThemedView>
      </Collapsible>

      {/* VR Step 2: Gaze Navigation */}
      <Collapsible 
        title="Step 2: Moving with Gaze" 
        icon="move-outline"
      >
        <Image
          source={require('@/assets/images/vr-marker.png')}
          style={styles.tutorialImage}
          contentFit="contain"
        />
        <ThemedText style={styles.stepDescription}>
          Navigate the museum with your gaze:
        </ThemedText>
        <ThemedView style={styles.stepList}>
          <ThemedText>- Look at the circular markers to move or enter rooms</ThemedText>
          <ThemedText>- Focus on a circle for 2 seconds to move there</ThemedText>
          <ThemedText>- Explore different rooms by moving between markers</ThemedText>
          <ThemedText>- each marker will take you to another room or you can use it to come back</ThemedText>
          <ThemedText>- gazing at cubes will give you a note about where you are</ThemedText>
        </ThemedView>
      </Collapsible>
    </ParallaxScrollView>
    
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 250,
    width: '100%',
  },
  titleContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
  introText: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  tutorialImage: {
    width: '100%',
    height: 200,
    marginVertical: 12,
    borderRadius: 8,
  },
  stepDescription: {
    marginBottom: 8,
  },
  stepList: {
    gap: 4,
    marginBottom: 12,
  },
  languageList: {
    marginLeft: 16,
    gap: 4,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  downloadButtonText: {
    color: '#1E3A8A',
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    marginTop: 16,
  },
  tipText: {
    flex: 1,
    color: '#92400E',
  },
});