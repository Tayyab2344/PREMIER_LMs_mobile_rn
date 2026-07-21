import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/theme';

export const RecordingTile = ({ recording, onPlay }) => {
  return (
    <TouchableOpacity
      style={[styles.container, recording.isLocked && styles.disabledContainer]}
      onPress={recording.isLocked ? null : onPlay}
      activeOpacity={recording.isLocked ? 1 : 0.7}
    >
      <View style={[styles.playIconBox, recording.isLocked && styles.lockedIconBox]}>
        <Ionicons
          name={recording.isLocked ? 'lock-closed' : 'play'}
          size={18}
          color={recording.isLocked ? Colors.textSecondary : Colors.primaryGreen}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          Lecture {recording.classNo}: {recording.title}
        </Text>
        <Text style={styles.subText}>{recording.duration} mins • Recorded Lecture</Text>
      </View>

      {!recording.isLocked && (
        <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  disabledContainer: {
    opacity: 0.6,
  },
  playIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${Colors.primaryGreen}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  lockedIconBox: {
    backgroundColor: Colors.borderLight,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  subText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
});
