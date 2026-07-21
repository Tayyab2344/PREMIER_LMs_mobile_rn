import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors } from '../config/theme';

export const ShimmerLoading = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primaryGreen} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
