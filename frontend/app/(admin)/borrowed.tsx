import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { borrowApi, Borrow, BorrowStatus } from '@/api';

export default function BorrowedListScreen() {
  const [borrowedItems, setBorrowedItems] = useState<Borrow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchBorrowed();
  }, []);

  const fetchBorrowed = async () => {
    try {
      const data = await borrowApi.getAll();
      setBorrowedItems(data.filter(b => b.status === BorrowStatus.BORROWED || b.status === BorrowStatus.OVERDUE));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBorrowed();
  };

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#ef4444" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={borrowedItems}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="bg-white rounded-2xl mb-4 p-4 shadow-sm border border-gray-100">
            {item.borrow_details?.map(detail => (
              <View key={detail.id} className="mb-2">
                <Text className="font-bold text-gray-800 text-lg">{detail.book?.title}</Text>
              </View>
            ))}
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-500">Borrowed by: <Text className="text-blue-600 font-medium">{item.user?.firstname} {item.user?.lastname}</Text></Text>
              <View className={`px-2 py-1 rounded-md ${item.status === BorrowStatus.OVERDUE ? 'bg-red-100' : 'bg-blue-100'}`}>
                <Text className={`text-[10px] font-bold uppercase ${item.status === BorrowStatus.OVERDUE ? 'text-red-600' : 'text-blue-600'}`}>
                  {item.status}
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center mt-2 pt-2 border-t border-gray-50">
              <Ionicons name="calendar-outline" size={16} color="#6b7280" />
              <Text className="text-gray-500 text-xs ml-1">
                Due Date: {item.due_date ? new Date(item.due_date).toLocaleDateString() : 'N/A'}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text className="text-center text-gray-400 mt-10">No active borrowed items found</Text>
        )}
      />
    </View>
  );
}
