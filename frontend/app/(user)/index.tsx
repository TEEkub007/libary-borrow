import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authApi, User, bookApi, Book } from '@/api';

export default function UserHome() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) setUser(JSON.parse(userStr));
      
      const books = await bookApi.getAll();
      setFeaturedBooks(books.slice(0, 5));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await authApi.logout();
    router.replace('/(auth)/login');
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="bg-blue-500 p-8 pt-12 rounded-b-3xl shadow-lg">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-lg opacity-80">Welcome back,</Text>
            <Text className="text-white text-3xl font-bold">{user?.firstname || 'Member'}</Text>
          </View>
          <TouchableOpacity 
            className="bg-blue-400 p-2 rounded-full ml-2"
            onPress={handleLogout}
          >
            <Ionicons name="log-out" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="p-6">
        <Text className="text-xl font-bold text-gray-800 mb-4">Quick Actions</Text>
        <View className="flex-row flex-wrap justify-between">
          <ActionCard 
            title="Browse Books" 
            icon="library" 
            color="bg-purple-100" 
            iconColor="#8b5cf6"
            onPress={() => router.push('/books')}
          />
          <ActionCard 
            title="Borrow Book" 
            icon="add-circle" 
            color="bg-green-100" 
            iconColor="#10b981"
            onPress={() => router.push('/borrow')}
          />
          <ActionCard 
            title="Return Book" 
            icon="return-up-back" 
            color="bg-orange-100" 
            iconColor="#f59e0b"
            onPress={() => router.push('/return')}
          />
          <ActionCard 
            title="My History" 
            icon="time" 
            color="bg-blue-100" 
            iconColor="#3b82f6"
            onPress={() => router.push('/history')}
          />
        </View>

        <Text className="text-xl font-bold text-gray-800 mt-8 mb-4">New Arrivals</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="space-x-4">
          {featuredBooks.map(book => (
            <BookCard key={book.id} title={book.title} author={book.author} />
          ))}
          {featuredBooks.length === 0 && (
            <Text className="text-gray-400 italic">No books found in database</Text>
          )}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

function ActionCard({ title, icon, color, iconColor, onPress }: any) {
  return (
    <TouchableOpacity 
      className={`${color} w-[48%] p-4 rounded-2xl mb-4 items-center`}
      onPress={onPress}
    >
      <Ionicons name={icon} size={32} color={iconColor} />
      <Text className="text-gray-800 font-bold mt-2">{title}</Text>
    </TouchableOpacity>
  );
}

function BookCard({ title, author }: any) {
  return (
    <View className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mr-4 w-40">
      <View className="bg-gray-200 h-48 rounded-lg mb-2 items-center justify-center">
        <Ionicons name="book-outline" size={40} color="#9ca3af" />
      </View>
      <Text className="font-bold text-gray-800" numberOfLines={1}>{title}</Text>
      <Text className="text-gray-500 text-xs" numberOfLines={1}>{author}</Text>
    </View>
  );
}
