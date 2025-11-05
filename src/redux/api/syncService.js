import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const syncTasksWithAPI = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/todos`, {
      timeout: 10000,
    });

    // Return only first 20 tasks to avoid overwhelming the UI
    return response.data.slice(0, 20);
  } catch (error) {
    console.error('Sync error:', error);
    throw new Error('Failed to sync with server');
  }
};

// Mock function for posting tasks (JSONPlaceholder doesn't persist)
export const postTaskToAPI = async task => {
  try {
    const response = await axios.post(`${API_BASE_URL}/todos`, {
      title: task.title,
      completed: task.completed,
      userId: 1,
    });
    return response.data;
  } catch (error) {
    console.error('Post error:', error);
    throw new Error('Failed to post task to server');
  }
};
