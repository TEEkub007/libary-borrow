import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { bookApi, categoryApi, Category } from '@/api';

export default function AddBookScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [copies, setCopies] = useState('1');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
      if (data.length > 0) setSelectedCategory(data[0].id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddBook = async () => {
    if (!title || !author) {
      Alert.alert('Error', 'Title and Author are required');
      return;
    }

    setLoading(true);
    try {
      await bookApi.create({
        title,
        author,
        isbn,
        category_id: selectedCategory || undefined,
        total_copies: parseInt(copies),
        available_copies: parseInt(copies),
      });
      
      Alert.alert('Success', 'Book added to database');
      setTitle('');
      setAuthor('');
      setIsbn('');
      setCopies('1');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white p-6">
      <Text className="text-gray-500 mb-6 font-semibold uppercase text-xs tracking-widest">Book Details</Text>
      
      <View className="space-y-4">
        <View>
          <Text className="text-gray-700 mb-1 font-medium">Book Title *</Text>
          <TextInput
            className="border border-gray-200 rounded-xl p-4 bg-gray-50"
            placeholder="e.g. The Great Gatsby"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View>
          <Text className="text-gray-700 mb-1 font-medium">Author *</Text>
          <TextInput
            className="border border-gray-200 rounded-xl p-4 bg-gray-50"
            placeholder="e.g. F. Scott Fitzgerald"
            value={author}
            onChangeText={setAuthor}
          />
        </View>

        <View>
          <Text className="text-gray-700 mb-1 font-medium">ISBN</Text>
          <TextInput
            className="border border-gray-200 rounded-xl p-4 bg-gray-50"
            placeholder="978-3-16-148410-0"
            value={isbn}
            onChangeText={setIsbn}
          />
        </View>

        <View>
          <Text className="text-gray-700 mb-1 font-medium">Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row space-x-2 py-2">
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full border ${selectedCategory === cat.id ? 'bg-red-500 border-red-500' : 'bg-white border-gray-200'}`}
              >
                <Text className={selectedCategory === cat.id ? 'text-white' : 'text-gray-600'}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View className="w-24">
          <Text className="text-gray-700 mb-1 font-medium">Copies</Text>
          <TextInput
            className="border border-gray-200 rounded-xl p-4 bg-gray-50 text-center"
            keyboardType="numeric"
            value={copies}
            onChangeText={setCopies}
          />
        </View>

        <TouchableOpacity 
          className={`bg-red-500 rounded-xl p-4 mt-8 shadow-md ${loading ? 'opacity-70' : ''}`}
          onPress={handleAddBook}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <View className="flex-row justify-center items-center">
              <Ionicons name="add" size={24} color="white" />
              <Text className="text-white font-bold text-lg ml-2">Add New Book</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
