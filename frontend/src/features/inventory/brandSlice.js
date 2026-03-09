import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchBrands = createAsyncThunk('inventory/fetchBrands', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/brands');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch brands');
  }
});

const brandSlice = createSlice({
  name: 'brands',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrands.pending, (state) => { state.loading = true; })
      .addCase(fetchBrands.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchBrands.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default brandSlice.reducer;
