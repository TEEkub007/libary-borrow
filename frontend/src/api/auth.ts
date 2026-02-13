import { apiClient } from './client';
import { AuthResponse, Login } from './types';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authApi = {
  login: async (data: Login): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    try {
      await AsyncStorage.setItem('token', response.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    } catch (e) {
      console.warn('Failed to save to AsyncStorage:', e);
    }
    return response.data;
  },
  logout: async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
    } catch (e) {
      console.warn('Failed to remove from AsyncStorage:', e);
    }
  },
};
