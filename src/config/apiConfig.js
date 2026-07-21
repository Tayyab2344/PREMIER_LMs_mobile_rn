import { Platform } from 'react-native';

const PROD_URL = 'https://premier-l-ms-backend-lhy5.vercel.app/api';
const LOCAL_URL_WEB_IOS = 'http://localhost:3001/api';
const LOCAL_URL_ANDROID = 'http://10.0.2.2:3001/api';

const USE_PROD_IN_DEBUG = true; // Match Flutter setting

export const getBaseUrl = () => {
  if (__DEV__ && !USE_PROD_IN_DEBUG) {
    if (Platform.OS === 'android') return LOCAL_URL_ANDROID;
    return LOCAL_URL_WEB_IOS;
  }
  return PROD_URL;
};

export const getFrontendUrl = () => {
  if (__DEV__ && !USE_PROD_IN_DEBUG) {
    if (Platform.OS === 'android') return 'http://10.0.2.2:3000';
    return 'http://localhost:3000';
  }
  return 'https://premier-lms-frontend.vercel.app';
};

export const apiConfig = {
  baseUrl: getBaseUrl(),
  frontendUrl: getFrontendUrl(),

  // Auth
  login: '/auth/login',
  register: '/auth/register',
  profile: '/auth/profile',
  logout: '/auth/logout',
  changePassword: '/auth/change-password',

  // Courses
  courses: '/courses',
  coursesAll: '/courses/all',
  
  // Classes
  studentClasses: '/classes/student',
  classToken: (id) => `/classes/${id}/recording-token`,
  
  // Batches
  batches: '/batches/active',

  // Recordings
  recordings: '/classes/recordings/student',
  recordingVerify: '/classes/recording/verify',
  
  // Admission
  submitAdmission: '/admissions/submit',
};
