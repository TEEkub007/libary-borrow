import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your local machine's IP address if testing on a real device
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4444/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn('AsyncStorage access failed:', e);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
