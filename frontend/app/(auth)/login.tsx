import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { authApi } from '@/api';

export default function LoginScreen() {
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
        router.replace('/(user)');
      }
    } catch (error: any) {
      Alert.alert('Login Failed', error.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center p-6 bg-white">
      <Text className="text-3xl font-bold text-center mb-8">Book Borrow App</Text>
      
      <View className="space-y-4">
        <View>
          <Text className="text-gray-600 mb-1">Username</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3"
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View>
          <Text className="text-gray-600 mb-1">Password</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          className={`bg-blue-500 rounded-lg p-4 mt-4 ${loading ? 'opacity-70' : ''}`}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-center font-bold text-lg">Login</Text>
          )}
        </TouchableOpacity>

        <View className="flex-row justify-center mt-4">
          <Text className="text-gray-600">Don't have an account? </Text>
          <Link href="/(auth)/register" asChild>
            <TouchableOpacity>
              <Text className="text-blue-500 font-bold">Register</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <TouchableOpacity 
          className="mt-4"
          onPress={() => router.push('/(auth)/admin-login')}
        >
          <Text className="text-gray-400 text-center text-sm italic">Admin Access</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
