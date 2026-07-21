import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/theme';

import { HomeScreen } from '../screens/home/HomeScreen';
import { CoursesScreen } from '../screens/courses/CoursesScreen';
import { LiveClassesScreen } from '../screens/live/LiveClassesScreen';
import { RecordingsScreen } from '../screens/recordings/RecordingsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: Colors.primaryGreen,
        },
        headerTintColor: '#FFF',
        headerTitleStyle: {
          fontWeight: '700',
        },
        tabBarActiveTintColor: Colors.primaryGreen,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopColor: Colors.borderLight,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'CoursesTab') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'LiveTab') {
            iconName = focused ? 'videocam' : 'videocam-outline';
          } else if (route.name === 'RecordingsTab') {
            iconName = focused ? 'play-circle' : 'play-circle-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Home', headerTitle: 'Premier LMS' }}
      />
      <Tab.Screen
        name="CoursesTab"
        component={CoursesScreen}
        options={{ title: 'Courses', headerTitle: 'All Courses' }}
      />
      <Tab.Screen
        name="LiveTab"
        component={LiveClassesScreen}
        options={{ title: 'Live', headerTitle: 'Live Classes' }}
      />
      <Tab.Screen
        name="RecordingsTab"
        component={RecordingsScreen}
        options={{ title: 'Recordings', headerTitle: 'Recorded Lectures' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile', headerTitle: 'My Profile' }}
      />
    </Tab.Navigator>
  );
};
