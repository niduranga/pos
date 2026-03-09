import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import categoryReducer from '../features/inventory/categorySlice';
import brandReducer from '../features/inventory/brandSlice';
import productReducer from '../features/inventory/productSlice';
import customerReducer from '../features/crm/customerSlice';
import saleReducer from '../features/sales/saleSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoryReducer,
    brands: brandReducer,
    products: productReducer,
    customers: customerReducer,
    sales: saleReducer,
    // Add other slices here (sales, purchases, etc.)
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
