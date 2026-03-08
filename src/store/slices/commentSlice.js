import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  comments: [],
  loading: false,
  error: null,
};

export const fetchCommentsByTask = createAsyncThunk('comments/fetchByTask', async (taskId) => {
  const response = await api.get(`/comments/task/${taskId}`);
  return response.data.data;
});

export const createComment = createAsyncThunk('comments/create', async (commentData) => {
  const response = await api.post('/comments', commentData);
  return response.data.data.comment;
});

export const updateComment = createAsyncThunk('comments/update', async ({ id, content }) => {
  const response = await api.put(`/comments/${id}`, { content });
  return response.data.data.comment;
});

export const deleteComment = createAsyncThunk('comments/delete', async (id) => {
  await api.delete(`/comments/${id}`);
  return id;
});

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    clearComments: (state) => {
      state.comments = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsByTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCommentsByTask.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload;
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.comments.unshift(action.payload);
      })
      .addCase(updateComment.fulfilled, (state, action) => {
        const index = state.comments.findIndex(c => c._id === action.payload._id);
        if (index !== -1) state.comments[index] = action.payload;
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter(c => c._id !== action.payload);
      });
  },
});

export const { clearComments } = commentSlice.actions;
export default commentSlice.reducer;
