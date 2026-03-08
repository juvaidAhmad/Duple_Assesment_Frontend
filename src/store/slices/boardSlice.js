import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  boards: [],
  currentBoard: null,
  loading: false,
  error: null,
};

export const fetchBoardsByProject = createAsyncThunk('boards/fetchByProject', async (projectId) => {
  const response = await api.get(`/boards/project/${projectId}`);
  return response.data.data.boards;
});

export const createBoard = createAsyncThunk('boards/create', async (boardData) => {
  const response = await api.post('/boards', boardData);
  return response.data.data.board;
});

export const updateBoard = createAsyncThunk('boards/update', async ({ id, data }) => {
  const response = await api.put(`/boards/${id}`, data);
  return response.data.data.board;
});

const boardSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    setCurrentBoard: (state, action) => {
      state.currentBoard = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoardsByProject.fulfilled, (state, action) => {
        state.boards = action.payload;
      })
      .addCase(createBoard.fulfilled, (state, action) => {
        state.boards.push(action.payload);
      })
      .addCase(updateBoard.fulfilled, (state, action) => {
        const index = state.boards.findIndex(b => b._id === action.payload._id);
        if (index !== -1) state.boards[index] = action.payload;
      });
  },
});

export const { setCurrentBoard } = boardSlice.actions;
export default boardSlice.reducer;
