import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  projects: [],
  currentProject: null,
  loading: false,
  error: null,
  pagination: { page: 1, limit: 10, total: 0 },
};

export const fetchProjects = createAsyncThunk('projects/fetchAll', async ({ page = 1, status } = {}) => {
  const response = await api.get('/projects', { params: { page, status } });
  return response.data;
});

export const fetchProjectById = createAsyncThunk('projects/fetchById', async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data.data.project;
});

export const createProject = createAsyncThunk('projects/create', async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data.data.project;
});

export const updateProject = createAsyncThunk('projects/update', async ({ id, data }) => {
  const response = await api.put(`/projects/${id}`, data);
  return response.data.data.project;
});

export const deleteProject = createAsyncThunk('projects/delete', async (id) => {
  await api.delete(`/projects/${id}`);
  return id;
});

export const addMember = createAsyncThunk('projects/addMember', async ({ projectId, memberData }) => {
  const response = await api.post(`/projects/${projectId}/members`, memberData);
  return response.data.data.project;
});

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearCurrentProject: (state) => {
      state.currentProject = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.currentProject = action.payload;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.projects.unshift(action.payload);
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.projects.findIndex(p => p._id === action.payload._id);
        if (index !== -1) state.projects[index] = action.payload;
        if (state.currentProject?._id === action.payload._id) {
          state.currentProject = action.payload;
        }
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p._id !== action.payload);
      })
      .addCase(addMember.fulfilled, (state, action) => {
        if (state.currentProject?._id === action.payload._id) {
          state.currentProject = action.payload;
        }
      });
  },
});

export const { clearCurrentProject } = projectSlice.actions;
export default projectSlice.reducer;
