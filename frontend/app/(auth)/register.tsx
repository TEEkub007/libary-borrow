import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { userApi, Role } from '@/api';

export default function RegisterScreen() {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!firstname || !lastname || !username || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await userApi.create({
        firstname,
        lastname,
        username,
        password,
        role: Role.MEMBER,
      });
      Alert.alert('Success', 'Account created successfully', [
        { text: 'OK', onPress: () => router.replace('/(auth)/login') }
      ]);
    } catch (error: any) {
      Alert.alert('Registration Failed', error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6 pt-20">
        <Text className="text-3xl font-bold text-center mb-8">Create Account</Text>
        
        <View className="space-y-4">
          <View>
            <Text className="text-gray-600 mb-1">First Name</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3"
              placeholder="First name"
              value={firstname}
              onChangeText={setFirstname}
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Last Name</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3"
              placeholder="Last name"
              value={lastname}
              onChangeText={setLastname}
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Username</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3"
              placeholder="Choose a username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Password</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3"
              placeholder="Create a password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <View>
            <Text className="text-gray-600 mb-1">Confirm Password</Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3"
              placeholder="Repeat your password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity 
            className={`bg-blue-500 rounded-lg p-4 mt-6 ${loading ? 'opacity-70' : ''}`}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-center font-bold text-lg">Register</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            className="mt-4"
            onPress={() => router.back()}
          >
            <Text className="text-blue-500 text-center font-bold">Back to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
