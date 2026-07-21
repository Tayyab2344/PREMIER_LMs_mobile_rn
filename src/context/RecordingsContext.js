import React, { createContext, useState, useContext } from 'react';
import api from '../services/apiService';
import { apiConfig } from '../config/apiConfig';
import { Recording } from '../models';

const RecordingsContext = createContext();

export const RecordingsProvider = ({ children }) => {
  const [recordings, setRecordings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadRecordings = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(apiConfig.recordings);
      const data = Array.isArray(response.data) ? response.data : (response.data.recordings || []);
      setRecordings(data.map((r) => new Recording(r)));
    } catch (err) {
      console.error('Failed to load recordings:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getRecordingToken = async (lectureId) => {
    try {
      const response = await api.post(`/classes/${lectureId}/recording-token`);
      return response.data?.token || null;
    } catch (err) {
      console.error('Failed to fetch recording token:', err);
      return null;
    }
  };

  // Group recordings by course name
  const recordingsByCourse = recordings.reduce((acc, rec) => {
    const key = rec.courseName || 'General';
    if (!acc[key]) acc[key] = [];
    acc[key].push(rec);
    return acc;
  }, {});

  return (
    <RecordingsContext.Provider
      value={{
        recordings,
        recordingsByCourse,
        isLoading,
        loadRecordings,
        getRecordingToken,
      }}
    >
      {children}
    </RecordingsContext.Provider>
  );
};

export const useRecordings = () => useContext(RecordingsContext);
