import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { borrowApi, Borrow, User, BorrowStatus } from '@/api';

export default function HistoryScreen() {
  const [history, setHistory] = useState<Borrow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (!userStr) return;
      const user: User = JSON.parse(userStr);

      const data = await borrowApi.getAll();
      const userHistory = data.filter(b => b.user_id === user.id);
      setHistory(userHistory.sort((a, b) => {
        const dateA = a.borrow_date ? new Date(a.borrow_date).getTime() : 0;
        const dateB = b.borrow_date ? new Date(b.borrow_date).getTime() : 0;
        return dateB - dateA;
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchHistory();
  };

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <FlatList
        data={history}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={() => (
          <Text className="text-gray-500 mb-4">Your recent activities</Text>
        )}
        renderItem={({ item }) => (
          <View className="mb-4">
            {item.borrow_details?.map(detail => (
              <View key={detail.id} className="flex-row items-center p-4 bg-gray-50 rounded-2xl mb-2 border border-gray-100">
                <View className={`w-10 h-10 rounded-full items-center justify-center mr-4 ${item.status === BorrowStatus.BORROWED ? 'bg-blue-100' : 'bg-green-100'}`}>
                  <Ionicons 
                    name={item.status === BorrowStatus.BORROWED ? "arrow-up-circle" : "arrow-down-circle"} 
                    size={24} 
                    color={item.status === BorrowStatus.BORROWED ? "#3b82f6" : "#10b981"} 
                  />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-gray-800">{detail.book?.title || 'Unknown Book'}</Text>
                  <Text className="text-gray-500 text-xs">
                    {item.status === BorrowStatus.RETURNED 
                      ? `Returned on ${item.return_date ? new Date(item.return_date).toLocaleDateString() : 'N/A'}` 
                      : `Borrowed on ${item.borrow_date ? new Date(item.borrow_date).toLocaleDateString() : 'N/A'}`}
                  </Text>
                </View>
                <Text className={`font-bold capitalize ${item.status === BorrowStatus.BORROWED ? 'text-blue-600' : 'text-green-600'}`}>
                  {item.status}
                </Text>
              </View>
            ))}
          </View>
        )}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-400 mt-10">No history found</Text>
        )}
      />
    </View>
  );
}
