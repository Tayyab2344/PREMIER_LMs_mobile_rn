import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../config/theme';
import { StarRating } from '../../widgets/StarRating';

export const CourseDetailScreen = ({ route, navigation }) => {
  const { course } = route.params || {};

  if (!course) {
    return (
      <View style={styles.center}>
        <Text>Course details unavailable.</Text>
      </View>
    );
  }

  const formattedFee = course.discountedFee ? `Rs. ${course.discountedFee.toLocaleString()}` : 'Free';
  const originalFee = course.originalFee ? `Rs. ${course.originalFee.toLocaleString()}` : null;

  return (
    <View style={styles.flex}>
      <ScrollView style={styles.container}>
        {/* Banner Image */}
        <Image
          source={{ uri: course.thumbnailUrl || 'https://via.placeholder.com/600x350' }}
          style={styles.heroImage}
        />

        <View style={styles.content}>
          <Text style={styles.category}>{course.category || 'Taxation'}</Text>
          <Text style={styles.title}>{course.name}</Text>
          <StarRating rating={course.rating} count={course.reviewsCount} />

          {/* Pricing Box */}
          <View style={[styles.priceBox, Shadows.card]}>
            <View>
              <Text style={styles.priceLabel}>Course Investment</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{formattedFee}</Text>
                {originalFee && <Text style={styles.originalPrice}>{originalFee}</Text>}
              </View>
            </View>
            <View style={styles.durationBadge}>
              <Ionicons name="calendar-outline" size={14} color={Colors.primaryGreen} />
              <Text style={styles.durationText}>{course.durationMonths} Months</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Course Overview</Text>
          <Text style={styles.description}>
            {course.description || 'Practical tax & corporate law training course with live classes, assignment grading, case studies, and recording access.'}
          </Text>

          {/* Key Features */}
          <Text style={styles.sectionTitle}>Key Features</Text>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.primaryGreen} />
            <Text style={styles.featureText}>Live Interactive Zoom Classes with Q&A</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.primaryGreen} />
            <Text style={styles.featureText}>24/7 Recorded Lecture Portal Access</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.primaryGreen} />
            <Text style={styles.featureText}>Practical Portal E-Filing & Compliance Case Studies</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.primaryGreen} />
            <Text style={styles.featureText}>Official Certification upon completion</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.applyBtn, Shadows.button]}
          onPress={() => navigation.navigate('Admission', { course })}
          activeOpacity={0.8}
        >
          <Text style={styles.applyBtnText}>Apply for Admission</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.bgLight },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1 },
  heroImage: { width: '100%', height: 220, backgroundColor: Colors.borderLight },
  content: { padding: 16, paddingBottom: 40 },
  category: { fontSize: 11, fontWeight: '800', color: Colors.primaryGreen, textTransform: 'uppercase', marginBottom: 4 },
  title: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  priceBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
  },
  priceLabel: { fontSize: 11, color: Colors.textSecondary },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 2 },
  price: { fontSize: 18, fontWeight: '800', color: Colors.primaryGreen, marginRight: 8 },
  originalPrice: { fontSize: 13, color: Colors.textSecondary, textDecorationLine: 'line-through' },
  durationBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: `${Colors.primaryGreen}15`, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  durationText: { fontSize: 12, color: Colors.primaryGreen, fontWeight: '700', marginLeft: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary, marginTop: 16, marginBottom: 8 },
  description: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  featureText: { fontSize: 13, color: Colors.textPrimary, marginLeft: 8 },
  bottomBar: { backgroundColor: Colors.bgCard, padding: 16, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  applyBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primaryGreen, height: 50, borderRadius: 10 },
  applyBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF', marginRight: 8 },
});
