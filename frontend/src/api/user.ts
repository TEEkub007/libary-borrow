import { apiClient } from './client';
import { User, CreateUser, UpdateUser } from './types';

export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  },
  getById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },
  create: async (data: CreateUser): Promise<User> => {
    const response = await apiClient.post<User>('/users', data);
    return response.data;
  },
  update: async (id: string, data: UpdateUser): Promise<User> => {
    const response = await apiClient.put<User>(`/users/${id}`, data);
    return response.data;
  },
  delete: async (id: string): Promise<User> => {
    const response = await apiClient.delete<User>(`/users/${id}`);
    return response.data;
  },
};
