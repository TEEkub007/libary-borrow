import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { bookApi, Book } from '@/api';

export default function BookListScreen() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const data = await bookApi.getAll();
      setBooks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBooks();
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) || 
    b.author?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white p-4">
      <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-2 mb-6">
        <Ionicons name="search" size={20} color="gray" />
        <TextInput
          className="flex-1 ml-2 text-gray-800"
          placeholder="Search books..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredBooks}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <View className="flex-row items-center p-4 border-b border-gray-100">
            <View className="w-12 h-16 bg-gray-200 rounded-md items-center justify-center mr-4">
              <Ionicons name="book" size={24} color="#9ca3af" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-800 text-lg">{item.title}</Text>
              <Text className="text-gray-500 text-sm">{item.author}</Text>
              <Text className="text-gray-400 text-xs mt-1">{item.category?.name || 'Uncategorized'}</Text>
            </View>
            <View className="items-end">
              <View className={`px-3 py-1 rounded-full ${item.available_copies > 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                <Text className={`text-xs font-bold ${item.available_copies > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {item.available_copies > 0 ? 'Available' : 'Borrowed'}
                </Text>
              </View>
              <Text className="text-[10px] text-gray-400 mt-1">{item.available_copies}/{item.total_copies} copies</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-400 mt-10">No books found</Text>
        )}
      />
    </View>
  );
}
