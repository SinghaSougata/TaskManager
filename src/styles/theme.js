export const lightTheme = {
  background: '#f5f5f5',
  surface: '#ffffff',
  primary: '#007AFF',
  secondary: '#5856D6',
  text: '#000000',
  textSecondary: '#666666',
  border: '#e0e0e0',
  error: '#FF3B30',
  success: '#34C759',
  shadow: '#000000',
  placeholder: '#999999',
  completed: '#34C759',
};

export const darkTheme = {
  background: '#1a1a1a',
  surface: '#2c2c2c',
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  text: '#ffffff',
  textSecondary: '#a0a0a0',
  border: '#3a3a3a',
  error: '#FF453A',
  success: '#32D74B',
  shadow: '#000000',
  placeholder: '#666666',
  completed: '#32D74B',
};

export const getTheme = isDarkMode => (isDarkMode ? darkTheme : lightTheme);
