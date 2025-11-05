import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useSelector } from 'react-redux';
import { getTheme } from '../styles/theme';

const TaskItem = ({ task, onPress, onDelete, onToggle }) => {
  const { isDarkMode } = useSelector(state => state.theme);
  const theme = getTheme(isDarkMode);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.surface,
      borderRadius: 12,
      marginBottom: 12,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 2,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      borderWidth: 1,
      borderColor: theme.border,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: task.completed ? theme.completed : theme.border,
      backgroundColor: task.completed ? theme.completed : 'transparent',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    checkmark: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    content: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      textDecorationLine: task.completed ? 'line-through' : 'none',
      opacity: task.completed ? 0.6 : 1,
    },
    description: {
      fontSize: 14,
      color: theme.textSecondary,
      marginTop: 4,
      textDecorationLine: task.completed ? 'line-through' : 'none',
      opacity: task.completed ? 0.6 : 1,
    },
    actions: {
      flexDirection: 'row',
      gap: 12,
    },
    iconButton: {
      padding: 4,
    },
    icon: {
      fontSize: 20,
    },
    badge: {
      backgroundColor: theme.primary,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
      marginTop: 4,
      alignSelf: 'flex-start',
    },
    badgeText: {
      color: '#ffffff',
      fontSize: 10,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <TouchableOpacity
        style={styles.checkbox}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        {task.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {task.title}
        </Text>
        {task.description && (
          <Text style={styles.description} numberOfLines={2}>
            {task.description}
          </Text>
        )}
        {task.isLocal && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>LOCAL</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onDelete}
          activeOpacity={0.7}
        >
          <Text style={styles.icon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default TaskItem;
