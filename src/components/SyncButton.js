import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { syncTasks } from '../redux/slices/tasksSlice';
import { getTheme } from '../styles/theme';
import { formatLastSyncTime } from '../utils/networkUtils';

const SyncButton = ({ isOnline }) => {
  const dispatch = useDispatch();
  const { isSyncing, lastSyncTime, syncError } = useSelector(
    state => state.tasks,
  );
  const { isDarkMode } = useSelector(state => state.theme);
  const theme = getTheme(isDarkMode);

  const handleSync = () => {
    if (!isSyncing && isOnline) {
      dispatch(syncTasks());
    }
  };

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      gap: 6,
    },
    buttonDisabled: {
      opacity: 0.5,
    },
    buttonText: {
      color: '#ffffff',
      fontSize: 12,
      fontWeight: '600',
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: isOnline ? theme.success : theme.error,
    },
    syncInfo: {
      fontSize: 10,
      color: theme.textSecondary,
      marginTop: 2,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.statusDot} />
      <TouchableOpacity
        style={[
          styles.button,
          (!isOnline || isSyncing) && styles.buttonDisabled,
        ]}
        onPress={handleSync}
        disabled={!isOnline || isSyncing}
        activeOpacity={0.7}
      >
        {isSyncing ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>
            {syncError ? '⚠️ Retry' : '🔄 Sync'}
          </Text>
        )}
        <Text style={styles.buttonText}>
          {formatLastSyncTime(lastSyncTime)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SyncButton;
