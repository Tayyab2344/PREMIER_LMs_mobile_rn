import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Providers
import { AuthProvider } from './src/context/AuthContext';
import { CoursesProvider } from './src/context/CoursesContext';
import { ClassesProvider } from './src/context/ClassesContext';
import { RecordingsProvider } from './src/context/RecordingsContext';

// Navigator
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CoursesProvider>
          <ClassesProvider>
            <RecordingsProvider>
              <StatusBar style="light" />
              <RootNavigator />
            </RecordingsProvider>
          </ClassesProvider>
        </CoursesProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
