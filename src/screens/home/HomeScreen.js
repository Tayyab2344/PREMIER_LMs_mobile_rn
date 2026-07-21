import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CoursesContext';
import { CourseCard } from '../../widgets/CourseCard';
import { SectionHeader } from '../../widgets/SectionHeader';

export const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { featuredCourses, courses } = useCourses();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back 👋</Text>
          <Text style={styles.userName}>{user?.name || 'Student'}</Text>
        </View>
        <TouchableOpacity style={styles.avatarCircle} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'S'}</Text>
        </TouchableOpacity>
      </View>

      {/* Banner / Admission CTA */}
      <View style={[styles.bannerCard, Shadows.card]}>
        <View style={styles.bannerBadge}>
          <Text style={styles.bannerBadgeText}>NEW ADMISSIONS OPEN</Text>
        </View>
        <Text style={styles.bannerTitle}>Master Income & Sales Tax Laws 2026</Text>
        <Text style={styles.bannerSubtitle}>Enroll now in live practical training batches</Text>
        <TouchableOpacity
          style={styles.bannerBtn}
          onPress={() => navigation.navigate('Admission')}
          activeOpacity={0.8}
        >
          <Text style={styles.bannerBtnText}>Apply for Admission</Text>
          <Ionicons name="arrow-forward" size={16} color={Colors.primaryGreen} />
        </TouchableOpacity>
      </View>

      {/* Quick Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={[styles.statBox, Shadows.card]}>
          <Ionicons name="book-outline" size={24} color={Colors.primaryGreen} />
          <Text style={styles.statNumber}>{courses.length}</Text>
          <Text style={styles.statLabel}>Available Courses</Text>
        </View>

        <View style={[styles.statBox, Shadows.card]}>
          <Ionicons name="videocam-outline" size={24} color={Colors.statusLive} />
          <Text style={styles.statNumber}>Live</Text>
          <Text style={styles.statLabel}>Interactive Classes</Text>
        </View>

        <View style={[styles.statBox, Shadows.card]}>
          <Ionicons name="play-circle-outline" size={24} color={Colors.secondaryGold} />
          <Text style={styles.statNumber}>24/7</Text>
          <Text style={styles.statLabel}>Recorded Access</Text>
        </View>
      </View>

      {/* Featured Courses Carousel */}
      <View style={styles.section}>
        <SectionHeader title="Featured Courses" onSeeAll={() => navigation.navigate('CoursesTab')} />
        <FlatList
          horizontal
          data={featuredCourses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CourseCard
              course={item}
              isHorizontal
              onPress={() => navigation.navigate('CourseDetail', { course: item })}
            />
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* All Courses List */}
      <View style={styles.section}>
        <SectionHeader title="All Training Programs" onSeeAll={() => navigation.navigate('CoursesTab')} />
        {courses.slice(0, 4).map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => navigation.navigate('CourseDetail', { course })}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight, padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 8,
  },
  greeting: { fontSize: 13, color: Colors.textSecondary, fontWeight: '500' },
  userName: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: Colors.secondaryGold },
  bannerCard: {
    backgroundColor: Colors.primaryDark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  bannerBadge: {
    backgroundColor: `${Colors.secondaryGold}30`,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  bannerBadgeText: {
    color: Colors.secondaryGold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  bannerTitle: { fontSize: 18, fontWeight: '800', color: '#FFF', marginBottom: 4 },
  bannerSubtitle: { fontSize: 13, color: '#D0D0D0', marginBottom: 16 },
  bannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondaryGold,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  bannerBtnText: {
    color: Colors.primaryDark,
    fontWeight: '800',
    fontSize: 13,
    marginRight: 6,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary, marginTop: 4 },
  statLabel: { fontSize: 10, color: Colors.textSecondary, textAlign: 'center', marginTop: 2 },
  section: { marginBottom: 16 },
});
