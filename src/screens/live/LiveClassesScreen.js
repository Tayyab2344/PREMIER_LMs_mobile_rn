import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Colors } from '../../config/theme';
import { useClasses } from '../../context/ClassesContext';
import { LiveClassCard } from '../../widgets/LiveClassCard';
import { EmptyState } from '../../widgets/EmptyState';

export const LiveClassesScreen = ({ navigation }) => {
  const { classes, isLoading, loadStudentClasses, getClassJoinToken } = useClasses();

  useEffect(() => {
    loadStudentClasses();
  }, []);

  const handleJoinClass = async (liveClass) => {
    const token = await getClassJoinToken(liveClass.id);
    if (token) {
      navigation.navigate('EmbeddedZoom', {
        classId: liveClass.id,
        token,
        title: liveClass.title,
      });
    } else {
      Alert.alert('Access Denied', 'Failed to retrieve Zoom join credentials for this class.');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <LiveClassCard liveClass={item} onJoin={() => handleJoinClass(item)} />
        )}
        contentContainerStyle={styles.listContent}
        refreshing={isLoading}
        onRefresh={loadStudentClasses}
        ListEmptyComponent={
          <EmptyState
            icon="videocam-outline"
            title="No Live Classes Scheduled"
            subtitle="Live class sessions will appear here when scheduled by your instructor."
            actionText="Refresh Schedule"
            onAction={loadStudentClasses}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight },
  listContent: { padding: 16 },
});
