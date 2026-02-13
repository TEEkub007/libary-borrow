import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { userApi, User, authApi } from '@/api';

export default function MemberListScreen() {
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const data = await userApi.getAll();
      setMembers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    await authApi.logout();
    router.replace('/(auth)/login');
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMembers();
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
      <View className="p-4 bg-white border-b border-gray-200 flex-row justify-between items-center">
        <Text className="text-xl font-bold">Manage Members</Text>
        <TouchableOpacity 
          onPress={handleLogout}
          className="p-2"
        >
          <Ionicons name="log-out" size={24} color="#ef4444" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={members}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center p-4 bg-white rounded-2xl mb-4 shadow-sm border border-gray-100">
            <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mr-4">
              <Text className="text-blue-600 font-bold text-lg">{item.firstname ? item.firstname[0] : item.username[0]}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-800 text-lg">{item.firstname} {item.lastname}</Text>
              <Text className="text-gray-500 text-sm">@{item.username}</Text>
            </View>
            <View className="items-end">
              <View className={`px-2 py-1 rounded-md mb-1 ${item.role === 'ADMIN' ? 'bg-red-100' : 'bg-green-100'}`}>
                <Text className={`text-[10px] font-bold ${item.role === 'ADMIN' ? 'text-red-600' : 'text-green-600'}`}>
                  {item.role}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}
