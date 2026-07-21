import api from './apiService';
import { apiConfig } from '../config/apiConfig';

export const authService = {
  login: async (email, password) => {
    const response = await api.post(apiConfig.login, { email, password });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post(apiConfig.register, userData);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get(apiConfig.profile);
    return response.data;
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await api.post(apiConfig.changePassword, {
      currentPassword,
      newPassword,
    });
    return response.data;
  },
};
