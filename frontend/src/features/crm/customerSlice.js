import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchCustomers = createAsyncThunk('crm/fetchCustomers', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/customers');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch customers');
  }
});

export const createCustomer = createAsyncThunk('crm/createCustomer', async (data, { rejectWithValue }) => {
  try {
    const response = await api.post('/customers', data);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || 'Failed to create customer');
  }
});

const customerSlice = createSlice({
  name: 'customers',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCustomers.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchCustomers.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createCustomer.fulfilled, (state, action) => { state.list.unshift(action.payload); });
  },
});

export default customerSlice.reducer;
