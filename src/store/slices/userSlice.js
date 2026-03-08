import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  users: [],
  loading: false,
  error: null,
};

export const fetchAllUsers = createAsyncThunk('users/fetchAll', async () => {
  const response = await api.get('/users/all');
  return response.data.data.users;
});

export const searchUsers = createAsyncThunk('users/search', async (query) => {
  const response = await api.get(`/users/search?q=${query}`);
  return response.data.data.users;
});

export const deleteUser = createAsyncThunk('users/delete', async (userId) => {
  await api.delete(`/users/${userId}`);
  return userId;
});

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsers: (state) => {
      state.users = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(user => user._id !== action.payload);
      });
  },
});

export const { clearUsers } = userSlice.actions;
export default userSlice.reducer;
