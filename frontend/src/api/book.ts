import { apiClient } from './client';
import { AuthResponse, Book, CreateBook, UpdateBook } from './types';

export const bookApi = {
  getAll: async (): Promise<Book[]> => {
    const response = await apiClient.get<Book[]>('/books');
    return response.data;
  },
  getById: async (id: string): Promise<Book> => {
    const response = await apiClient.get<Book>(`/books/${id}`);
    return response.data;
  },
  create: async (data: CreateBook): Promise<Book> => {
    const response = await apiClient.post<Book>('/books', data);
    return response.data;
  },
  update: async (id: string, data: UpdateBook): Promise<Book> => {
    const response = await apiClient.put<Book>(`/books/${id}`, data);
    return response.data;
  },
  delete: async (id: string): Promise<Book> => {
    const response = await apiClient.delete<Book>(`/books/${id}`);
    return response.data;
  },
};
