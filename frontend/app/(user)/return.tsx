import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { borrowApi, Borrow, User, BorrowStatus } from '@/api';

export default function ReturnScreen() {
  const [activeBorrows, setActiveBorrows] = useState<Borrow[]>([]);
  const [selectedBorrows, setSelectedBorrows] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchActiveBorrows();
  }, []);

  const fetchActiveBorrows = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (!userStr) return;
      const user: User = JSON.parse(userStr);

      const data = await borrowApi.getAll();
      // Filter for current user and status 'borrowed'
      const userBorrows = data.filter(b => b.user_id === user.id && b.status === 'borrowed');
      setActiveBorrows(userBorrows);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async () => {
    if (selectedBorrows.length === 0) {
      Alert.alert('Error', 'Please select at least one record to return');
      return;
    }

    setSubmitting(true);
    try {
      for (const borrowId of selectedBorrows) {
        await borrowApi.update(borrowId, {
          status: BorrowStatus.RETURNED,
          return_date: new Date().toISOString()
        });
      }
      
      Alert.alert('Success', 'Books returned successfully!', [
        { text: 'OK', onPress: () => router.replace('/(user)') }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to process return');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleBorrow = (id: string) => {
    if (selectedBorrows.includes(id)) {
      setSelectedBorrows(selectedBorrows.filter(bid => bid !== id));
    } else {
      setSelectedBorrows([...selectedBorrows, id]);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#f97316" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="p-6 border-b border-gray-100 flex-row items-center">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold">Return Books</Text>
      </View>

      <ScrollView className="flex-1 p-4">
        <Text className="text-gray-500 mb-4 px-2">Select books you want to return</Text>
        
        {activeBorrows.map(borrow => (
          <View key={borrow.id}>
            {borrow.borrow_details?.map(detail => (
              <ReturnItem 
                key={detail.id}
                id={borrow.id} 
                title={detail.book?.title || 'Unknown Book'} 
                borrowDate={borrow.borrow_date ? new Date(borrow.borrow_date).toLocaleDateString() : 'N/A'}
                selected={selectedBorrows.includes(borrow.id)} 
                onPress={() => toggleBorrow(borrow.id)} 
              />
            ))}
          </View>
        ))}

        {activeBorrows.length === 0 && (
          <Text className="text-center text-gray-400 mt-10">You have no active borrowed books</Text>
        )}
      </ScrollView>

      <View className="p-6 bg-gray-50 border-t border-gray-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-gray-600">Selected for Return:</Text>
          <Text className="font-bold text-orange-600">{selectedBorrows.length}</Text>
        </View>
        <TouchableOpacity 
          className={`p-4 rounded-xl items-center ${selectedBorrows.length > 0 && !submitting ? 'bg-orange-500' : 'bg-gray-300'}`}
          onPress={handleReturn}
          disabled={selectedBorrows.length === 0 || submitting}
        >
          {submitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">Process Return</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ReturnItem({ title, borrowDate, selected, onPress }: any) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className={`p-4 rounded-xl mb-3 border ${selected ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text className={`text-lg ${selected ? 'text-orange-700 font-bold' : 'text-gray-800'}`}>{title}</Text>
          <Text className="text-gray-500 text-sm italic">Borrowed on: {borrowDate}</Text>
        </View>
        <Ionicons 
          name={selected ? "checkbox" : "square-outline"} 
          size={24} 
          color={selected ? "#f97316" : "#9ca3af"} 
        />
      </View>
    </TouchableOpacity>
  );
}
