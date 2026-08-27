import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from './src/constants/theme';
import { todoApi, initApiConfig } from './src/api/todoApi';

// Components
import Header from './src/components/Header';
import StatsCard from './src/components/StatsCard';
import FilterBar from './src/components/FilterBar';
import TodoItem from './src/components/TodoItem';
import TodoModal from './src/components/TodoModal';
import EmptyState from './src/components/EmptyState';
import ConfigModal from './src/components/ConfigModal';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [currentStatus, setCurrentStatus] = useState('all');
  const [currentCategory, setCurrentCategory] = useState('All');

  // Modals & Actions
  const [todoModalVisible, setTodoModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [configModalVisible, setConfigModalVisible] = useState(false);

  // In-app feedback toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Fetch todos & stats from backend
  const fetchData = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      }

      try {
        const [todosRes, statsRes] = await Promise.all([
          todoApi.getTodos({
            search: searchQuery,
            status: currentStatus,
            category: currentCategory,
          }),
          todoApi.getStats(),
        ]);

        if (todosRes?.success) {
          setTodos(todosRes.data);
          setIsConnected(true);
        }

        if (statsRes?.success) {
          setStats(statsRes.data);
        }
      } catch (err) {
        console.warn('API fetch error:', err.message);
        setIsConnected(false);
        if (!isRefresh) {
          showToast(`Backend connection issue: ${err.message}`, 'error');
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [searchQuery, currentStatus, currentCategory]
  );

  // Initial load
  useEffect(() => {
    const init = async () => {
      await initApiConfig();
      fetchData();
    };
    init();
  }, [fetchData]);

  // Handle Toggle completion
  const handleToggle = async (id) => {
    // Optimistic update
    const previousTodos = [...todos];
    setTodos((prev) =>
      prev.map((t) =>
        t._id === id
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : null,
            }
          : t
      )
    );

    try {
      const res = await todoApi.toggleTodo(id);
      if (res?.success) {
        // Refresh stats
        const statsRes = await todoApi.getStats();
        if (statsRes?.success) setStats(statsRes.data);
      } else {
        setTodos(previousTodos);
      }
    } catch (err) {
      setTodos(previousTodos);
      showToast(err.message || 'Failed to toggle task', 'error');
    }
  };

  // Handle Create or Edit submission
  const handleSaveTodo = async (payload) => {
    try {
      if (editingTodo) {
        const res = await todoApi.updateTodo(editingTodo._id, payload);
        if (res?.success) {
          showToast('Task updated successfully!');
          fetchData();
        }
      } else {
        const res = await todoApi.createTodo(payload);
        if (res?.success) {
          showToast('Task created successfully!');
          fetchData();
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to save task', 'error');
    } finally {
      setEditingTodo(null);
    }
  };

  // Handle Delete task
  const handleDelete = (id) => {
    const executeDelete = async () => {
      // Optimistic delete
      const previousTodos = [...todos];
      setTodos((prev) => prev.filter((t) => t._id !== id));

      try {
        const res = await todoApi.deleteTodo(id);
        if (res?.success) {
          showToast('Task deleted');
          const statsRes = await todoApi.getStats();
          if (statsRes?.success) setStats(statsRes.data);
        } else {
          setTodos(previousTodos);
        }
      } catch (err) {
        setTodos(previousTodos);
        showToast(err.message || 'Failed to delete task', 'error');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to delete this task?')) {
        executeDelete();
      }
    } else {
      Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: executeDelete },
      ]);
    }
  };

  // Handle Clear all completed tasks
  const handleClearCompleted = async () => {
    const executeClear = async () => {
      try {
        const res = await todoApi.clearCompleted();
        if (res?.success) {
          showToast(res.message || 'Cleared completed tasks');
          fetchData();
        }
      } catch (err) {
        showToast(err.message || 'Failed to clear completed tasks', 'error');
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Clear all completed tasks?')) {
        executeClear();
      }
    } else {
      Alert.alert('Clear Completed', 'Remove all finished tasks?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: executeClear },
      ]);
    }
  };

  const handleOpenEdit = (todo) => {
    setEditingTodo(todo);
    setTodoModalVisible(true);
  };

  const handleOpenAdd = () => {
    setEditingTodo(null);
    setTodoModalVisible(true);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCurrentStatus('all');
    setCurrentCategory('All');
  };

  const isFiltered =
    searchQuery.trim() !== '' || currentStatus !== 'all' || currentCategory !== 'All';

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      {/* In-app Toast Banner */}
      {toast && (
        <View
          style={[
            styles.toastBanner,
            toast.type === 'error' ? styles.toastError : styles.toastSuccess,
          ]}
        >
          <Ionicons
            name={toast.type === 'error' ? 'alert-circle' : 'checkmark-circle'}
            size={18}
            color={COLORS.white}
          />
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}

      {/* Main Container */}
      <View style={styles.container}>
        {/* Header */}
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenSettings={() => setConfigModalVisible(true)}
          isConnected={isConnected}
          onOpenAddModal={handleOpenAdd}
        />

        {/* Task List with Headers */}
        {loading && !refreshing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Connecting to TaskFlow...</Text>
          </View>
        ) : (
          <FlatList
            data={todos}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <TodoItem
                todo={item}
                onToggle={handleToggle}
                onEdit={handleOpenEdit}
                onDelete={handleDelete}
              />
            )}
            ListHeaderComponent={
              <>
                {/* Stats Overview */}
                <StatsCard
                  stats={stats}
                  totalTasks={todos.length}
                  completedTasks={completedCount}
                />

                {/* Filters and category chips */}
                <FilterBar
                  currentStatus={currentStatus}
                  onStatusChange={setCurrentStatus}
                  currentCategory={currentCategory}
                  onCategoryChange={setCurrentCategory}
                  completedCount={completedCount}
                  onClearCompleted={handleClearCompleted}
                />
              </>
            }
            ListEmptyComponent={
              <EmptyState
                isFiltered={isFiltered}
                onAction={handleOpenAdd}
                onResetFilters={handleResetFilters}
              />
            }
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => fetchData(true)}
                tintColor={COLORS.primary}
                colors={[COLORS.primary]}
              />
            }
          />
        )}

        {/* Floating Action Button for Adding Tasks */}
        <TouchableOpacity
          style={styles.fab}
          onPress={handleOpenAdd}
          activeOpacity={0.85}
          accessibilityLabel="Add New Task"
        >
          <Ionicons name="add" size={30} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Add / Edit Task Modal */}
      <TodoModal
        visible={todoModalVisible}
        onClose={() => {
          setTodoModalVisible(false);
          setEditingTodo(null);
        }}
        onSubmit={handleSaveTodo}
        initialData={editingTodo}
      />

      {/* Backend Configuration Modal */}
      <ConfigModal
        visible={configModalVisible}
        onClose={() => setConfigModalVisible(false)}
        onConfigSaved={() => {
          fetchData();
          showToast('Backend API configuration updated!');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  toastBanner: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    left: SPACING.md,
    right: SPACING.md,
    zIndex: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: RADIUS.md,
    ...SHADOWS.medium,
  },
  toastSuccess: {
    backgroundColor: '#059669',
  },
  toastError: {
    backgroundColor: '#DC2626',
  },
  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 90,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
});
