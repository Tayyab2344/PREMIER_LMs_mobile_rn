import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../config/theme';
import { useCourses } from '../../context/CoursesContext';
import { CourseCard } from '../../widgets/CourseCard';
import { FilterBottomSheet } from '../../widgets/FilterBottomSheet';
import { EmptyState } from '../../widgets/EmptyState';

export const CoursesScreen = ({ navigation }) => {
  const {
    filteredCourses,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    loadCourses,
    isLoading,
  } = useCourses();

  const [filterVisible, setFilterVisible] = useState(false);

  const categories = ['All', 'Income Tax', 'Sales Tax', 'Corporate Law'];

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courses..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
          <Ionicons name="options-outline" size={22} color={Colors.primaryGreen} />
        </TouchableOpacity>
      </View>

      {/* Category Pills */}
      <View style={styles.pillsWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsContainer}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.pill, isSelected && styles.activePill]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.pillText, isSelected && styles.activePillText]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Course List */}
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => navigation.navigate('CourseDetail', { course: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshing={isLoading}
        onRefresh={loadCourses}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No courses found"
            subtitle="Try searching with a different term or filter."
          />
        }
      />

      <FilterBottomSheet
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgLight },
  searchRow: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 8,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: Colors.textPrimary },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  pillsWrapper: { height: 44, marginBottom: 8 },
  pillsContainer: { paddingHorizontal: 16, alignItems: 'center' },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.bgCard,
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  activePill: { backgroundColor: Colors.primaryGreen, borderColor: Colors.primaryGreen },
  pillText: { fontSize: 13, color: Colors.textSecondary, fontWeight: '500' },
  activePillText: { color: '#FFF', fontWeight: '700' },
  listContent: { padding: 16 },
});
