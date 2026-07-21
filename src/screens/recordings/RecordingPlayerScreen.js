import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../config/theme';
import api from '../../services/apiService';
import { apiConfig } from '../../config/apiConfig';

export const RecordingPlayerScreen = ({ route, navigation }) => {
  const { token } = route.params || {};

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [videoId, setVideoId] = useState(null);
  const [courseName, setCourseName] = useState('Recording');
  const [playing, setPlaying] = useState(true);

  const expiryTimerRef = useRef(null);

  useEffect(() => {
    verifyAndLoadVideo();
    return () => {
      if (expiryTimerRef.current) clearTimeout(expiryTimerRef.current);
    };
  }, []);

  const verifyAndLoadVideo = async () => {
    try {
      setIsLoading(true);
      const response = await api.post(apiConfig.recordingVerify, { token });
      const data = response.data;

      if (data.type === 'youtube' && data.videoId) {
        setVideoId(data.videoId);
        setCourseName(data.courseName || 'Recording');

        if (data.expiresInSeconds && data.expiresInSeconds > 0) {
          startExpiryTimer(data.expiresInSeconds);
        }
      } else {
        setError('Invalid recording data received.');
      }
    } catch (err) {
      setError('Failed to verify recording token. It may have expired.');
    } finally {
      setIsLoading(false);
    }
  };

  const startExpiryTimer = (seconds) => {
    if (expiryTimerRef.current) clearTimeout(expiryTimerRef.current);
    expiryTimerRef.current = setTimeout(() => {
      setPlaying(false);
      Alert.alert(
        'Access Expired',
        'Your viewing session for this recording has expired.',
        [{ text: 'OK', onPress: () => navigation.goBack() }],
        { cancelable: false }
      );
    }, seconds * 1000);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryGreen} />
        <Text style={styles.loadingText}>Loading Secure Player...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="red" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.goBackBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.goBackText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const screenWidth = Dimensions.get('window').width;
  const playerHeight = (screenWidth * 9) / 16;

  const originUrl = Platform.OS === 'web' && typeof window !== 'undefined'
    ? window.location.origin
    : 'https://youtube.com';

  return (
    <ScrollView style={styles.container}>
      {/* Player Section with Security Overlays */}
      <View style={[styles.playerBox, { height: playerHeight }]}>
        <YoutubePlayer
          height={playerHeight}
          play={playing}
          videoId={videoId}
          initialPlayerParams={{
            preventFullScreen: false,
            showClosedCaptions: false,
            rel: false,
          }}
          webViewProps={{
            origin: originUrl,
          }}
        />

        {/* Security Shield Overlays (Blocks YouTube UI redirects) */}
        <View style={styles.topLeftShield} pointerEvents="auto" />
        <View style={styles.topRightShield} pointerEvents="auto" />
        <View style={styles.bottomRightShield} pointerEvents="auto" />
      </View>

      {/* Recording Details */}
      <View style={styles.detailsBox}>
        <Text style={styles.title}>{courseName}</Text>
        <Text style={styles.sandboxedNotice}>
          This recording is securely sandboxed. You cannot open it externally.
        </Text>

        <View style={styles.warningCard}>
          <View style={styles.warningHeader}>
            <Ionicons name="warning-outline" size={20} color="#B45309" />
            <Text style={styles.warningTitle}>Private Video Issues?</Text>
          </View>
          <Text style={styles.warningBody}>
            If this video displays a "Private Video" error, make sure you are signed in to YouTube with an authorized Google account, or ensure video visibility is set to Unlisted in LMS settings.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  loadingContainer: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#FFF', marginTop: 12, fontSize: 14 },
  errorContainer: { flex: 1, backgroundColor: Colors.bgLight, alignItems: 'center', justifyContent: 'center', padding: 24 },
  errorText: { fontSize: 15, color: Colors.textPrimary, textAlign: 'center', marginVertical: 16 },
  goBackBtn: { backgroundColor: Colors.primaryGreen, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  goBackText: { color: '#FFF', fontWeight: '700' },
  playerBox: { backgroundColor: '#000', position: 'relative' },
  topLeftShield: { position: 'absolute', top: 0, left: 0, width: 220, height: 60, backgroundColor: 'transparent' },
  topRightShield: { position: 'absolute', top: 0, right: 0, width: 140, height: 60, backgroundColor: 'transparent' },
  bottomRightShield: { position: 'absolute', bottom: 0, right: 0, width: 100, height: 50, backgroundColor: 'transparent' },
  detailsBox: { backgroundColor: Colors.bgLight, padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  title: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  sandboxedNotice: { fontSize: 12, color: Colors.textSecondary, marginBottom: 16 },
  warningCard: { backgroundColor: '#FEF3C7', borderWidth: 1, borderColor: '#FCD34D', borderRadius: 10, padding: 14 },
  warningHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  warningTitle: { fontSize: 13, fontWeight: '800', color: '#92400E', marginLeft: 6 },
  warningBody: { fontSize: 12, color: '#78350F', lineHeight: 18 },
});
