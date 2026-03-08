import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  tasks: [],
  currentTask: null,
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async (filters = {}) => {
  const response = await api.get('/tasks', { params: filters });
  return response.data.data;
});

export const fetchTasksByBoard = createAsyncThunk('tasks/fetchByBoard', async (boardId) => {
  const response = await api.get(`/tasks/board/${boardId}`);
  return response.data.data.tasks;
});

export const createTask = createAsyncThunk('tasks/create', async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data.data.task;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }) => {
  const response = await api.put(`/tasks/${id}`, data);
  return response.data.data.task;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await api.delete(`/tasks/${id}`);
  return id;
});

export const reorderTasks = createAsyncThunk('tasks/reorder', async (reorderData) => {
  await api.post('/tasks/reorder', reorderData);
  return reorderData;
});

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setCurrentTask: (state, action) => {
      state.currentTask = action.payload;
    },
    clearTasks: (state) => {
      state.tasks = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasksByBoard.fulfilled, (state, action) => {
        state.tasks = action.payload;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(t => t._id === action.payload._id);
        if (index !== -1) state.tasks[index] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(t => t._id !== action.payload);
      })
      .addCase(reorderTasks.fulfilled, (state, action) => {
        const { taskOrders, status } = action.payload;
        taskOrders.forEach(({ taskId, order }) => {
          const task = state.tasks.find(t => t._id === taskId);
          if (task) {
            task.order = order;
            task.status = status;
          }
        });
      });
  },
});

export const { setCurrentTask, clearTasks } = taskSlice.actions;
export default taskSlice.reducer;
