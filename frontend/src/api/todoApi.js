import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

const STORAGE_KEY_API_URL = '@todo_api_base_url';

// Auto-detect host IP if running via Expo Go on physical device or emulator
export const getDefaultApiUrl = () => {
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location?.origin) {
    // If running on custom dev port 8081 or 19006, point to port 5000, otherwise same-origin
    if (window.location.port === '8081' || window.location.port === '19006') {
      return `http://${window.location.hostname}:5000/api/todos`;
    }
    return `${window.location.origin}/api/todos`;
  }

  // If running via Expo Go, hostUri has the format "192.168.X.X:8081"
  const hostUri = Constants.expoConfig?.hostUri || Constants.manifest2?.extra?.expoClient?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    if (ip && ip !== 'localhost' && ip !== '127.0.0.1') {
      return `http://${ip}:5000/api/todos`;
    }
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:5000/api/todos';
  }

  return 'http://localhost:5000/api/todos';
};

let currentBaseUrl = getDefaultApiUrl();

// Initialize custom URL from AsyncStorage if user configured one
export const initApiConfig = async () => {
  try {
    const savedUrl = await AsyncStorage.getItem(STORAGE_KEY_API_URL);
    if (savedUrl) {
      currentBaseUrl = savedUrl;
    }
  } catch (err) {
    console.warn('Could not read saved API URL:', err);
  }
  return currentBaseUrl;
};

export const getBaseUrl = () => currentBaseUrl;

export const setBaseUrl = async (newUrl) => {
  let cleaned = newUrl.trim();
  if (cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  if (!cleaned.includes('/api/todos')) {
    cleaned = `${cleaned}/api/todos`;
  }
  currentBaseUrl = cleaned;
  await AsyncStorage.setItem(STORAGE_KEY_API_URL, cleaned);
  return currentBaseUrl;
};

// Generic request helper with timeout and friendly error messaging
const apiRequest = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Connection timed out. Check if backend is running.');
    }
    throw error;
  }
};

export const todoApi = {
  // Get all todos with optional query filters
  async getTodos(filters = {}) {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.priority && filters.priority !== 'All') params.append('priority', filters.priority);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.order) params.append('order', filters.order);

    const queryString = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`${currentBaseUrl}${queryString}`);
  },

  // Get overview stats
  async getStats() {
    return apiRequest(`${currentBaseUrl}/stats/overview`);
  },

  // Create new task
  async createTodo(payload) {
    return apiRequest(currentBaseUrl, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // Update existing task
  async updateTodo(id, payload) {
    return apiRequest(`${currentBaseUrl}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  // Toggle completion
  async toggleTodo(id) {
    return apiRequest(`${currentBaseUrl}/${id}/toggle`, {
      method: 'PATCH',
    });
  },

  // Delete task
  async deleteTodo(id) {
    return apiRequest(`${currentBaseUrl}/${id}`, {
      method: 'DELETE',
    });
  },

  // Clear completed tasks
  async clearCompleted() {
    return apiRequest(`${currentBaseUrl}/actions/clear-completed`, {
      method: 'DELETE',
    });
  },

  // Test backend connection
  async checkHealth() {
    const rootUrl = currentBaseUrl.replace('/api/todos', '');
    return apiRequest(`${rootUrl}/api/health`);
  },
};
