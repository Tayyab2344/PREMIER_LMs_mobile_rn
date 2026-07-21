import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Colors } from '../../config/theme';
import { apiConfig } from '../../config/apiConfig';

export const EmbeddedZoomScreen = ({ route }) => {
  const { classId, token } = route.params || {};

  useEffect(() => {
    // Force landscape mode for Zoom Meeting screen
    async function lockLandscape() {
      try {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
      } catch (e) {
        console.warn('Orientation lock failed:', e);
      }
    }
    lockLandscape();

    return () => {
      // Restore portrait mode on exit
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  const classroomUrl = `${apiConfig.frontendUrl}/dashboard/classes/${classId}?token=${token}&fromApp=true`;

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: classroomUrl }}
        style={styles.flex}
        javaScriptEnabled
        domStorageEnabled
        userAgent="PremierLMSMobileWebView"
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primaryGreen} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  flex: { flex: 1 },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
