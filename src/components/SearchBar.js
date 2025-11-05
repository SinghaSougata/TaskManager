import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';
import { getTheme } from '../styles/theme';

const SearchBar = ({ value, onChangeText }) => {
  const { isDarkMode } = useSelector(state => state.theme);
  const theme = getTheme(isDarkMode);

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.background,
      borderRadius: 10,
      paddingHorizontal: 12,
      height: 44,
      borderWidth: 1,
      borderColor: theme.border,
    },
    icon: {
      fontSize: 18,
      marginRight: 8,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: theme.text,
      padding: 0,
    },
    clearButton: {
      padding: 4,
      marginLeft: 8,
    },
    clearText: {
      fontSize: 16,
      color: theme.textSecondary,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        placeholder="Search tasks..."
        placeholderTextColor={theme.placeholder}
        value={value}
        onChangeText={onChangeText}
      />
      {value.length > 0 && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => onChangeText('')}
          activeOpacity={0.7}
        >
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchBar;
