import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/apiService';
import { apiConfig } from '../config/apiConfig';
import { Course } from '../models';

const CoursesContext = createContext();

export const CoursesProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(apiConfig.courses);
      const data = Array.isArray(response.data) ? response.data : (response.data.courses || []);
      const parsed = data.map((c) => new Course(c));
      setCourses(parsed);
      setFeaturedCourses(parsed.filter((c) => c.isFeatured || c.rating >= 4.5));
    } catch (err) {
      console.error('Failed to load courses:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCourses = courses.filter((c) => {
    const matchesCategory = selectedCategory === 'All' || c.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <CoursesContext.Provider
      value={{
        courses,
        featuredCourses,
        filteredCourses,
        isLoading,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        loadCourses,
      }}
    >
      {children}
    </CoursesContext.Provider>
  );
};

export const useCourses = () => useContext(CoursesContext);
