# Task Manager - React Native

A feature-rich Task Manager application built with React Native, featuring offline-first architecture with sync capabilities, Redux Persist for state management, and dark mode support.

## Features

- **CRUD Operations**: Add, edit, delete, and mark tasks as complete
- **Search**: Search tasks by title
- **Offline First**: All tasks saved locally using Redux Persist
- **Sync with API**: Sync tasks with JSONPlaceholder API when online
- **Dark Mode**: Toggle between light and dark themes
- **Network Detection**: Automatic detection of online/offline status
- **Modern UI**: Clean and intuitive user interface

## Tech Stack

- **React Native**: Mobile framework
- **Redux Toolkit**: State management
- **Redux Persist**: Local persistence
- **AsyncStorage**: Storage engine
- **@react-native-community/netinfo**: Network status detection
- **Axios**: HTTP client

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- React Native development environment set up
- iOS Simulator (Mac) or Android Emulator

### Steps

1. **Clone the repository** (or create a new React Native project):

```bash
npx react-native init TaskManager
cd TaskManager
```

2. **Install dependencies**:

```bash
npm install @reduxjs/toolkit react-redux redux-persist
npm install @react-native-async-storage/async-storage
npm install @react-native-community/netinfo
npm install axios
```

3. **iOS specific** (Mac only):

```bash
cd ios && pod install && cd ..
```

4. **Copy the source files** into your project following the folder structure above.

5. **Run the application**:

For iOS:

```bash
npm run ios
```

For Android:

```bash
npm run android
```

## Usage

### Adding a Task

1. Tap the "+" (Add Task) button at the bottom right
2. Enter task title and description
3. Tap "Add Task" to save

### Editing a Task

1. Tap on any task in the list
2. Modify the title or description
3. Tap "Update Task" to save changes

### Deleting a Task

1. Swipe left on a task (or tap the task to open edit mode)
2. Tap the delete (trash) icon

### Searching Tasks

1. Use the search bar at the top of the screen
2. Type to filter tasks by title
3. Clear the search to see all tasks

### Syncing with API

- **Auto-sync**: The app automatically attempts to sync when you go online
- **Manual sync**: Tap the "Sync Now" button at the top
- **Sync status**: Shows last sync time and current network status

### Dark Mode

- Tap the moon/sun icon in the top right to toggle dark mode
- Theme preference is persisted across app restarts

## API Integration

The app syncs with JSONPlaceholder API:

- **Endpoint**: `https://jsonplaceholder.typicode.com/todos`
- **Sync Strategy**:
  - Fetches remote tasks on sync
  - Merges with local tasks (local changes take precedence)
  - Mock API doesn't persist changes (for demo purposes)

## State Management

### Redux Slices

**tasksSlice**:

- `tasks`: Array of task objects
- `lastSyncTime`: Timestamp of last successful sync
- Actions: addTask, updateTask, deleteTask, toggleTask, syncTasks

**themeSlice**:

- `isDarkMode`: Boolean for theme state
- Action: toggleTheme

### Redux Persist

- **Storage**: AsyncStorage
- **Persisted State**: Both tasks and theme
- **Rehydration**: Automatic on app launch

## Offline Functionality

- All CRUD operations work offline
- Tasks are immediately saved to AsyncStorage via Redux Persist
- Changes are queued and synced when connection is restored
- Network status indicator shows current connection state

### Common Issues

1. **Metro bundler issues**:

```bash
npm start -- --reset-cache
```

2. **Build errors**:

```bash
# Clean Android
cd android && ./gradlew clean && cd ..

# Clean iOS (Mac only)
cd ios && pod deintegrate && pod install && cd ..
```

3. **AsyncStorage not found**:

```bash
npm install @react-native-async-storage/async-storage
cd ios && pod install && cd .. # Mac only
```
