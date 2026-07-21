import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Shadows } from '../config/theme';
import { StarRating } from './StarRating';

export const CourseCard = ({ course, onPress, isHorizontal = false }) => {
  const formattedFee = course.discountedFee ? `Rs. ${course.discountedFee.toLocaleString()}` : 'Free';
  const originalFee = course.originalFee ? `Rs. ${course.originalFee.toLocaleString()}` : null;

  if (isHorizontal) {
    return (
      <TouchableOpacity style={[styles.cardHorizontal, Shadows.card]} onPress={onPress} activeOpacity={0.8}>
        <Image
          source={{ uri: course.thumbnailUrl || 'https://via.placeholder.com/300x180' }}
          style={styles.imageHorizontal}
        />
        <View style={styles.contentHorizontal}>
          <Text style={styles.categoryBadge}>{course.category || 'Taxation'}</Text>
          <Text style={styles.title} numberOfLines={2}>{course.name}</Text>
          <StarRating rating={course.rating} count={course.reviewsCount} />
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formattedFee}</Text>
            {originalFee && <Text style={styles.originalPrice}>{originalFee}</Text>}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={[styles.card, Shadows.card]} onPress={onPress} activeOpacity={0.8}>
      <Image
        source={{ uri: course.thumbnailUrl || 'https://via.placeholder.com/300x180' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.categoryBadge}>{course.category || 'Taxation'}</Text>
        <Text style={styles.title} numberOfLines={2}>{course.name}</Text>
        <StarRating rating={course.rating} count={course.reviewsCount} />
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formattedFee}</Text>
          {originalFee && <Text style={styles.originalPrice}>{originalFee}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: Colors.borderLight,
  },
  content: {
    padding: 12,
  },
  cardHorizontal: {
    flexDirection: 'row',
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    marginRight: 14,
    width: 280,
    overflow: 'hidden',
  },
  imageHorizontal: {
    width: 100,
    height: '100%',
    backgroundColor: Colors.borderLight,
  },
  contentHorizontal: {
    flex: 1,
    padding: 10,
  },
  categoryBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primaryGreen,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primaryGreen,
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 11,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
});
