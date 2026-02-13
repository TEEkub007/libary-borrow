import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { authApi } from '@/api';

export default function AdminLoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login({ username, password });
      if (response.user.role === 'ADMIN') {
        router.replace('/(admin)/members');
      } else {
        await authApi.logout();
        Alert.alert('Access Denied', 'You do not have administrator privileges');
      }
    } catch (error: any) {
      Alert.alert('Login Failed', error.response?.data?.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center p-6 bg-gray-900">
      <View className="items-center mb-8">
        <Ionicons name="shield-checkmark" size={64} color="#ef4444" />
        <Text className="text-3xl font-bold text-white mt-4">Admin Portal</Text>
        <Text className="text-gray-400">Security Access Required</Text>
      </View>
      
      <View className="space-y-4">
        <View>
          <Text className="text-gray-300 mb-1">Admin Username</Text>
          <TextInput
            className="bg-gray-800 border border-gray-700 text-white rounded-lg p-3"
            placeholder="Username"
            placeholderTextColor="#6b7280"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View>
          <Text className="text-gray-300 mb-1">Admin Password</Text>
          <TextInput
            className="bg-gray-800 border border-gray-700 text-white rounded-lg p-3"
            placeholder="Password"
            placeholderTextColor="#6b7280"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          className={`bg-red-600 rounded-lg p-4 mt-6 ${loading ? 'opacity-70' : ''}`}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-center font-bold text-lg">Secure Login</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          className="mt-6"
          onPress={() => router.replace('/(auth)/login')}
        >
          <Text className="text-gray-500 text-center">Return to User Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
