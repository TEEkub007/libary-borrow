import { apiClient } from './client';
import { Category, CreateCategory, UpdateCategory } from './types';

export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get<Category[]>('/categories');
    return response.data;
  },
  getById: async (id: string): Promise<Category> => {
    const response = await apiClient.get<Category>(`/categories/${id}`);
    return response.data;
  },
  create: async (data: CreateCategory): Promise<Category> => {
    const response = await apiClient.post<Category>('/categories', data);
    return response.data;
  },
  update: async (id: string, data: UpdateCategory): Promise<Category> => {
    const response = await apiClient.put<Category>(`/categories/${id}`, data);
    return response.data;
  },
  delete: async (id: string): Promise<Category> => {
    const response = await apiClient.delete<Category>(`/categories/${id}`);
    return response.data;
  },
};
