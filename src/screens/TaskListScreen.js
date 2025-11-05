import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTask, toggleTask, syncTasks } from '../redux/slices/tasksSlice';
import { toggleTheme } from '../redux/slices/themeSlice';
import { getTheme } from '../styles/theme';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import SearchBar from '../components/SearchBar';
import SyncButton from '../components/SyncButton';
import { subscribeToNetworkChanges } from '../utils/networkUtils';
import { SafeAreaView } from 'react-native-safe-area-context';

const TaskListScreen = () => {
  const dispatch = useDispatch();
  const { tasks } = useSelector(state => state.tasks);
  const { isDarkMode } = useSelector(state => state.theme);
  const theme = getTheme(isDarkMode);

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToNetworkChanges(online => {
      setIsOnline(online);
      if (online) {
        // Auto-sync when coming online
        dispatch(syncTasks());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleAddTask = () => {
    setSelectedTask(null);
    setIsModalVisible(true);
  };

  const handleEditTask = task => {
    setSelectedTask(task);
    setIsModalVisible(true);
  };

  const handleDeleteTask = taskId => {
    dispatch(deleteTask(taskId));
  };

  const handleToggleTask = taskId => {
    dispatch(toggleTask(taskId));
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      backgroundColor: theme.surface,
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: theme.text,
    },
    themeButton: {
      padding: 8,
    },
    themeIcon: {
      fontSize: 24,
    },
    listContent: {
      padding: 16,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 100,
    },
    emptyText: {
      fontSize: 18,
      color: theme.textSecondary,
      textAlign: 'center',
    },
    fab: {
      position: 'absolute',
      right: 20,
      bottom: 20,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: theme.primary,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 8,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    fabText: {
      fontSize: 32,
      color: '#ffffff',
      fontWeight: '300',
    },
    taskCount: {
      fontSize: 14,
      color: theme.textSecondary,
      marginTop: 4,
    },
  });

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {searchQuery
          ? 'No tasks found'
          : 'No tasks yet.\nTap + to add your first task!'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Tasks</Text>
            <Text style={styles.taskCount}>
              {filteredTasks.length}{' '}
              {filteredTasks.length === 1 ? 'task' : 'tasks'}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <SyncButton isOnline={isOnline} />
            <TouchableOpacity
              onPress={handleThemeToggle}
              style={styles.themeButton}
            >
              <Text style={styles.themeIcon}>{isDarkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() => handleEditTask(item)}
            onDelete={() => handleDeleteTask(item.id)}
            onToggle={() => handleToggleTask(item.id)}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyList}
      />

      <TouchableOpacity style={styles.fab} onPress={handleAddTask}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <TaskForm
        visible={isModalVisible}
        task={selectedTask}
        onClose={() => setIsModalVisible(false)}
      />
    </SafeAreaView>
  );
};

export default TaskListScreen;
