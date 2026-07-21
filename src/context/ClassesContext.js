import React, { createContext, useState, useContext } from 'react';
import api from '../services/apiService';
import { apiConfig } from '../config/apiConfig';
import { LiveClass } from '../models';

const ClassesContext = createContext();

export const ClassesProvider = ({ children }) => {
  const [classes, setClasses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadStudentClasses = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(apiConfig.studentClasses);
      const data = Array.isArray(response.data) ? response.data : (response.data.classes || []);
      setClasses(data.map((item) => new LiveClass(item)));
    } catch (err) {
      console.error('Failed to load student classes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getClassJoinToken = async (classId) => {
    try {
      const response = await api.post(apiConfig.classToken(classId));
      return response.data?.token || null;
    } catch (err) {
      console.error('Failed to get class join token:', err);
      return null;
    }
  };

  return (
    <ClassesContext.Provider
      value={{
        classes,
        isLoading,
        loadStudentClasses,
        getClassJoinToken,
      }}
    >
      {children}
    </ClassesContext.Provider>
  );
};

export const useClasses = () => useContext(ClassesContext);
