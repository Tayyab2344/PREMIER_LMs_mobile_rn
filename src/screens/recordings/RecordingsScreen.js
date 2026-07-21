import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { useRecordings } from '../../context/RecordingsContext';
import { RecordingTile } from '../../widgets/RecordingTile';
import { EmptyState } from '../../widgets/EmptyState';

export const RecordingsScreen = ({ navigation }) => {
  const { recordingsByCourse, isLoading, loadRecordings, getRecordingToken } = useRecordings();
  const [expandedCourses, setExpandedCourses] = useState({});

  useEffect(() => {
    loadRecordings();
  }, []);

  const toggleExpand = (courseName) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [courseName]: !prev[courseName],
    }));
  };

  const handlePlayRecording = async (rec) => {
    const token = await getRecordingToken(rec.id);
    if (token) {
      navigation.navigate('RecordingPlayer', { token });
    } else {
      Alert.alert('Access Denied', 'Failed to retrieve recording token.');
    }
  };

  const courseNames = Object.keys(recordingsByCourse);

  return (
    <View style={styles.container}>
      <FlatList
        data={courseNames}
        keyExtractor={(item) => item}
        refreshing={isLoading}
        onRefresh={loadRecordings}
        renderItem={({ item: courseName }) => {
          const recordings = recordingsByCourse[courseName];
          const isExpanded = expandedCourses[courseName] ?? true;

          return (
            <View style={[styles.card, Shadows.card]}>
              <TouchableOpacity style={styles.header} onPress={() => toggleExpand(courseName)} activeOpacity={0.8}>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{recordings.length}</Text>
                </View>
                <View style={styles.headerInfo}>
                  <Text style={styles.courseTitle}>{courseName}</Text>
                  <Text style={styles.courseSub}>{recordings.length} lectures</Text>
                </View>
                <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={20} color={Colors.textSecondary} />
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.list}>
                  {recordings.map((rec) => (
                    <RecordingTile key={rec.id} recording={rec} onPlay={() => handlePlayRecording(rec)} />
                  ))}
                </View>
              )}
            </View>
          );
        }}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="play-circle-outline"
            title="No Recordings Available"
            subtitle="Recorded lectures will appear here after your classes take place."
            actionText="Refresh Portal"
            onAction={loadRecordings}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight },
  listContent: { padding: 16 },
  card: { backgroundColor: Colors.bgCard, borderRadius: 12, marginBottom: 14, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  countBadge: { width: 40, height: 40, borderRadius: 8, backgroundColor: `${Colors.primaryGreen}15`, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  countText: { fontSize: 14, fontWeight: '700', color: Colors.primaryGreen },
  headerInfo: { flex: 1 },
  courseTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  courseSub: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  list: { paddingHorizontal: 16, paddingBottom: 8 },
});
