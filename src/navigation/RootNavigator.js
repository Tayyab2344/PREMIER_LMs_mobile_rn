import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors } from '../config/theme';
import { useAuth } from '../context/AuthContext';

// Navigators & Screens
import { BottomTabNavigator } from './BottomTabNavigator';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { SignupScreen } from '../screens/auth/SignupScreen';
import { UnderReviewScreen } from '../screens/auth/UnderReviewScreen';
import { CourseDetailScreen } from '../screens/courses/CourseDetailScreen';
import { AdmissionScreen } from '../screens/admission/AdmissionScreen';
import { EmbeddedZoomScreen } from '../screens/live/EmbeddedZoomScreen';
import { RecordingPlayerScreen } from '../screens/recordings/RecordingPlayerScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { isLoggedIn, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryGreen} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: Colors.primaryGreen },
          headerTintColor: '#FFF',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        {!isLoggedIn ? (
          // Auth Stack
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
          </>
        ) : user && !user.isActive ? (
          // Under Review Screen
          <Stack.Screen name="UnderReview" component={UnderReviewScreen} options={{ headerShown: false }} />
        ) : (
          // App Stack
          <>
            <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="CourseDetail" component={CourseDetailScreen} options={{ title: 'Course Details' }} />
            <Stack.Screen name="Admission" component={AdmissionScreen} options={{ title: 'Online Admission' }} />
            <Stack.Screen name="EmbeddedZoom" component={EmbeddedZoomScreen} options={{ title: 'Live Classroom' }} />
            <Stack.Screen name="RecordingPlayer" component={RecordingPlayerScreen} options={{ title: 'Recorded Lecture' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.bgLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
