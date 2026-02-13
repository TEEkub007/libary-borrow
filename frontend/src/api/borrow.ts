import { apiClient } from './client';
import { Borrow, CreateBorrow, UpdateBorrow } from './types';

export const borrowApi = {
  getAll: async (): Promise<Borrow[]> => {
    const response = await apiClient.get<Borrow[]>('/borrows');
    return response.data;
  },
  getById: async (id: string): Promise<Borrow> => {
    const response = await apiClient.get<Borrow>(`/borrows/${id}`);
    return response.data;
  },
  create: async (data: CreateBorrow): Promise<Borrow> => {
    const response = await apiClient.post<Borrow>('/borrows', data);
    return response.data;
  },
  update: async (id: string, data: UpdateBorrow): Promise<Borrow> => {
    const response = await apiClient.put<Borrow>(`/borrows/${id}`, data);
    return response.data;
  },
  delete: async (id: string): Promise<Borrow> => {
    const response = await apiClient.delete<Borrow>(`/borrows/${id}`);
    return response.data;
  },
};
