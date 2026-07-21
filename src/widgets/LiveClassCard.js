import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../config/theme';

export const LiveClassCard = ({ liveClass, onJoin }) => {
  const isLive = liveClass.status === 'live';
  const statusColor = isLive
    ? Colors.statusLive
    : liveClass.status === 'completed'
    ? Colors.statusCompleted
    : Colors.statusScheduled;

  return (
    <View style={[styles.card, Shadows.card]}>
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: `${statusColor}18` }]}>
          <View style={[styles.dot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {isLive ? 'LIVE NOW' : liveClass.status.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.classNo}>Class #{liveClass.classNo}</Text>
      </View>

      <Text style={styles.title}>{liveClass.title}</Text>
      <Text style={styles.courseName}>{liveClass.courseName} • {liveClass.batchName}</Text>

      <View style={styles.footer}>
        <View style={styles.timeInfo}>
          <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
          <Text style={styles.timeText}>{liveClass.duration} mins</Text>
        </View>

        {isLive && (
          <TouchableOpacity style={styles.joinBtn} onPress={onJoin} activeOpacity={0.8}>
            <Ionicons name="videocam" size={14} color="#FFF" />
            <Text style={styles.joinBtnText}>Join Class</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  classNo: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  courseName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.statusLive,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  joinBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 6,
  },
});
