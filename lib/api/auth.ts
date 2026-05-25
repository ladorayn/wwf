import { apiClient } from './client';
import * as SecureStore from 'expo-secure-store';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  User,
  UserProfile,
  ApiResponse,
} from '@/lib/types/api';

export const authApi = {
  // Login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);

    // Store token securely
    if (response.data.data.token) {
      await SecureStore.setItemAsync('auth_token', response.data.data.token);
      await SecureStore.setItemAsync('user_data', JSON.stringify(response.data.data.user));
    }

    return response.data;
  },

  // Register
  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    const response = await apiClient.post<RegisterResponse>('/auth/register', data);

    // Note: Register doesn't return token because account needs admin verification
    // User will need to login after admin activates their account
    // No token storage here

    return response.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Always clear local storage
      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('user_data');
    }
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/me');

    // Update stored user data
    await SecureStore.setItemAsync('user_data', JSON.stringify(response.data));

    return response.data;
  },

  // Get current user profile with TPS3R data
  getMe: async (): Promise<UserProfile> => {
    const response = await apiClient.get<ApiResponse<UserProfile>>('/auth/me');

    // Update stored user data
    await SecureStore.setItemAsync('user_data', JSON.stringify(response.data.data));

    return response.data.data;
  },

  // Check if user is authenticated
  isAuthenticated: async (): Promise<boolean> => {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      return !!token;
    } catch {
      return false;
    }
  },

  // Get stored token
  getToken: async (): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync('auth_token');
    } catch {
      return null;
    }
  },

  // Get stored user data
  getStoredUser: async (): Promise<User | null> => {
    try {
      const userData = await SecureStore.getItemAsync('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  },
};
