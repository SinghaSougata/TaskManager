import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { syncTasksWithAPI } from '../api/syncService';

// Async thunk for syncing tasks
export const syncTasks = createAsyncThunk(
  'tasks/syncTasks',
  async (_, { rejectWithValue }) => {
    try {
      const remoteTasks = await syncTasksWithAPI();
      return remoteTasks;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    lastSyncTime: null,
    isSyncing: false,
    syncError: null,
  },
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
        createdAt: new Date().toISOString(),
        isLocal: true,
      };
      state.tasks.unshift(newTask);
    },
    updateTask: (state, action) => {
      const index = state.tasks.findIndex(
        task => task.id === action.payload.id,
      );
      if (index !== -1) {
        state.tasks[index] = {
          ...state.tasks[index],
          ...action.payload,
          isLocal: true,
        };
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.isLocal = true;
      }
    },
    clearSyncError: state => {
      state.syncError = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(syncTasks.pending, state => {
        state.isSyncing = true;
        state.syncError = null;
      })
      .addCase(syncTasks.fulfilled, (state, action) => {
        state.isSyncing = false;
        state.lastSyncTime = new Date().toISOString();

        // Merge remote tasks with local tasks
        // Keep local tasks and add remote tasks that don't exist locally
        const localTaskIds = state.tasks
          .filter(task => task.isLocal)
          .map(task => task.id);

        const remoteTasks = action.payload.map(task => ({
          ...task,
          id: task.id.toString(),
          description: task.title,
          isLocal: false,
        }));

        // Add remote tasks that aren't already in local state
        remoteTasks.forEach(remoteTask => {
          const exists = state.tasks.some(
            localTask => localTask.id === remoteTask.id,
          );
          if (!exists) {
            state.tasks.push(remoteTask);
          }
        });
      })
      .addCase(syncTasks.rejected, (state, action) => {
        state.isSyncing = false;
        state.syncError = action.payload || 'Sync failed';
      });
  },
});

export const { addTask, updateTask, deleteTask, toggleTask, clearSyncError } =
  tasksSlice.actions;

export default tasksSlice.reducer;
