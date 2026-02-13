import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { bookApi, borrowApi, Book, User } from '@/api';

export default function BorrowScreen() {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubloading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchAvailableBooks();
  }, []);

  const fetchAvailableBooks = async () => {
    try {
      const data = await bookApi.getAll();
      setBooks(data.filter(b => b.available_copies > 0));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async () => {
    if (selectedBooks.length === 0) {
      Alert.alert('Error', 'Please select at least one book');
      return;
    }

    setSubloading(true);
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (!userStr) throw new Error('User not found');
      const user: User = JSON.parse(userStr);

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 7); // 7 days from now

      await borrowApi.create({
        user_id: user.id,
        due_date: dueDate.toISOString(),
        book_ids: selectedBooks,
      });

      Alert.alert('Success', 'Books borrowed successfully!', [
        { text: 'OK', onPress: () => router.replace('/(user)') }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to borrow books');
    } finally {
      setSubloading(false);
    }
  };

  const toggleBook = (id: string) => {
    if (selectedBooks.includes(id)) {
      setSelectedBooks(selectedBooks.filter(bid => bid !== id));
    } else {
      setSelectedBooks([...selectedBooks, id]);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="p-6 border-b border-gray-100 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold">Borrow Books</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        <Text className="text-gray-500 mb-4 px-2">Select available books to borrow</Text>
        
        {books.map(book => (
          <BorrowItem 
            key={book.id}
            id={book.id} 
            title={book.title} 
            author={book.author}
            selected={selectedBooks.includes(book.id)} 
            onPress={() => toggleBook(book.id)} 
          />
        ))}

        {books.length === 0 && (
          <Text className="text-center text-gray-400 mt-10">No books available for borrowing</Text>
        )}
      </ScrollView>

      <View className="p-6 bg-gray-50 border-t border-gray-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-gray-600">Selected Items:</Text>
          <Text className="font-bold text-blue-600">{selectedBooks.length}</Text>
        </View>
        <TouchableOpacity 
          className={`p-4 rounded-xl items-center ${selectedBooks.length > 0 && !submitting ? 'bg-blue-500' : 'bg-gray-300'}`}
          onPress={handleBorrow}
          disabled={selectedBooks.length === 0 || submitting}
        >
          {submitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Confirm Borrowing</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

function BorrowItem({ title, author, selected, onPress }: any) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`flex-row items-center p-4 rounded-xl mb-3 border ${selected ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
    >
      <View className="flex-1">
        <Text className={`text-lg ${selected ? 'text-blue-700 font-bold' : 'text-gray-800'}`}>{title}</Text>
        <Text className="text-gray-500 text-sm">{author}</Text>
      </View>
      <Ionicons 
        name={selected ? "checkbox" : "square-outline"} 
        size={24} 
        color={selected ? "#3b82f6" : "#9ca3af"} 
      />
    </TouchableOpacity>
  );
}
