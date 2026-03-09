import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const processSale = createAsyncThunk('sales/processSale', async (data, { rejectWithValue }) => {
  try {
    const response = await api.post('/sales', data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Sale processing failed');
  }
});

export const fetchSales = createAsyncThunk('sales/fetchSales', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/sales');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch sales');
  }
});

const saleSlice = createSlice({
  name: 'sales',
  initialState: { history: [], loading: false, error: null, currentSale: null },
  reducers: {
    resetCurrentSale: (state) => { state.currentSale = null; state.error = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(processSale.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(processSale.fulfilled, (state, action) => { state.loading = false; state.currentSale = action.payload; })
      .addCase(processSale.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchSales.fulfilled, (state, action) => { state.history = action.payload; });
  },
});

export const { resetCurrentSale } = saleSlice.actions;
export default saleSlice.reducer;
