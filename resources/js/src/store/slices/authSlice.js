import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        permissions: [], // උදා: ['manage_products_create', 'manage_products_read']
        role: null,      // 'admin' හෝ 'product_manager'
    },
    reducers: {
        setLoginDetails: (state, action) => {
            state.user = action.payload.user;
            state.permissions = action.payload.permissions;
            state.role = action.payload.role;
        },
        logout: (state) => {
            state.user = null;
            state.permissions = [];
            state.role = null;
        }
    },
});

export const { setLoginDetails, logout } = authSlice.actions;
export default authSlice.reducer;
