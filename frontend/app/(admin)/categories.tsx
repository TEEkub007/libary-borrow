import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, ActivityIndicator, RefreshControl, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categoryApi, Category } from '@/api';

export default function CategoryScreen() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchCategories();
  };

  const handleOpenModal = (category: Category | null = null) => {
    setCurrentCategory(category);
    setCategoryName(category ? category.name : '');
    setIsModalVisible(true);
  };

  const handleSubmit = async () => {
    if (!categoryName.trim()) {
      Alert.alert('Error', 'Category name is required');
      return;
    }

    setSubmitting(true);
    try {
      if (currentCategory) {
        await categoryApi.update(currentCategory.id, { name: categoryName });
        Alert.alert('Success', 'Category updated');
      } else {
        await categoryApi.create({ name: categoryName });
        Alert.alert('Success', 'Category created');
      }
      setIsModalVisible(false);
      fetchCategories();
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to save category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Category',
      'Are you sure you want to delete this category?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await categoryApi.delete(id);
              fetchCategories();
            } catch (error: any) {
              Alert.alert('Error', error.response?.data?.message || 'Failed to delete category');
            }
          }
        }
      ]
    );
  };

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-4 bg-white border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-xl font-bold">Book Categories</Text>
        <TouchableOpacity 
          onPress={() => handleOpenModal()}
          className="bg-red-500 p-2 rounded-full"
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center p-4 bg-white rounded-2xl mb-4 shadow-sm border border-gray-100">
            <View className="flex-1">
              <Text className="font-bold text-gray-800 text-lg">{item.name}</Text>
            </View>
            <View className="flex-row space-x-2">
              <TouchableOpacity 
                onPress={() => handleOpenModal(item)}
                className="p-2 bg-blue-50 rounded-full"
              >
                <Ionicons name="pencil" size={20} color="#3b82f6" />
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => handleDelete(item.id)}
                className="p-2 bg-red-50 rounded-full"
              >
                <Ionicons name="trash" size={20} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-400 mt-10">No categories found</Text>
        )}
      />

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View className="flex-1 justify-center items-center bg-black/50 p-6">
          <View className="bg-white w-full rounded-3xl p-6 shadow-xl">
            <Text className="text-2xl font-bold mb-4">
              {currentCategory ? 'Edit Category' : 'Add New Category'}
            </Text>
            
            <TextInput
              className="border border-gray-200 rounded-xl p-4 bg-gray-50 mb-6"
              placeholder="Category Name"
              value={categoryName}
              onChangeText={setCategoryName}
              autoFocus
            />

            <View className="flex-row space-x-4">
              <TouchableOpacity 
                onPress={() => setIsModalVisible(false)}
                className="flex-1 p-4 rounded-xl border border-gray-200 items-center"
              >
                <Text className="font-bold text-gray-600">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={handleSubmit}
                disabled={submitting}
                className="flex-1 p-4 rounded-xl bg-red-500 items-center"
              >
                {submitting ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="font-bold text-white">Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
